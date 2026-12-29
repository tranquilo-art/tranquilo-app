// The emailed step between a signup form and the contact list. The signup
// travels encrypted in the link, so nothing is stored until it is confirmed.

import {
  createCipheriv,
  createDecipheriv,
  createHmac,
  randomBytes,
} from "node:crypto";
import { localizedPagePath } from "../src/i18n/pages.ts";
import { TRANQUILO_CONFIG } from "./config.generated.ts";
import type { QuerySql } from "./img-store.ts";
import { ACQUIRE_SQL } from "./items-rate-limit.ts";

const KEY_LABEL = "subscribe-confirm-v1";
const ADDRESS_LABEL = "subscribe-address-v1";
const IV_BYTES = 12;
const TAG_BYTES = 16;
const EMAIL_TIMEOUT_MS = 8000;
const PRODUCTION_ORIGIN = "https://tranquilo.art";

export interface Signup {
  email: string;
  source: string;
  locale: string | null;
}

const COPY = {
  en: {
    subject: "Confirm your email for Tranquilo",
    text: (url: string, hours: number) =>
      `Confirm that you want to hear from Tranquilo:\n\n${url}\n\n` +
      `This link expires in ${hours} hours. ` +
      "If you didn't ask for it, you can ignore this email.",
  },
  "pt-BR": {
    subject: "Confirme seu e-mail para o Tranquilo",
    text: (url: string, hours: number) =>
      `Confirme que você quer receber mensagens do Tranquilo:\n\n${url}\n\n` +
      `Este link expira em ${hours} horas. ` +
      "Se você não pediu, pode ignorar este e-mail.",
  },
};

function linkTtlHours(): number {
  return TRANQUILO_CONFIG.subscribe.link_ttl_hours;
}

function derivedKey(secret: string, label: string): Buffer {
  return createHmac("sha256", secret).update(label).digest();
}

export function sealSignup(
  signup: Signup,
  secret: string,
  now: number = Date.now(),
): string {
  const iv = randomBytes(IV_BYTES);
  const cipher = createCipheriv(
    "aes-256-gcm",
    derivedKey(secret, KEY_LABEL),
    iv,
  );
  const body = Buffer.concat([
    cipher.update(
      JSON.stringify({ ...signup, expires: now + linkTtlHours() * 3600_000 }),
    ),
    cipher.final(),
  ]);
  return Buffer.concat([iv, cipher.getAuthTag(), body]).toString("base64url");
}

// Null for a token that is altered, expired or not ours.
export function openSignup(
  token: string,
  secret: string,
  now: number = Date.now(),
): Signup | null {
  try {
    const raw = Buffer.from(token, "base64url");
    const decipher = createDecipheriv(
      "aes-256-gcm",
      derivedKey(secret, KEY_LABEL),
      raw.subarray(0, IV_BYTES),
      { authTagLength: TAG_BYTES },
    );
    decipher.setAuthTag(raw.subarray(IV_BYTES, IV_BYTES + TAG_BYTES));
    const text = Buffer.concat([
      decipher.update(raw.subarray(IV_BYTES + TAG_BYTES)),
      decipher.final(),
    ]).toString("utf8");
    const { email, source, locale, expires } = JSON.parse(text);
    return expires > now ? { email, source, locale } : null;
  } catch (_err) {
    return null;
  }
}

// The token sits in the fragment, so it stays out of server logs.
export function confirmUrl(token: string, locale: string | null): string {
  const origin = process.env.CANONICAL_ORIGIN || PRODUCTION_ORIGIN;
  const url = new URL(
    localizedPagePath(locale ?? "en", "confirm.html"),
    origin,
  );
  url.hash = `t=${token}`;
  return url.toString();
}

function addressBucket(email: string, secret: string): string {
  const digest = createHmac("sha256", derivedKey(secret, ADDRESS_LABEL))
    .update(email.trim().toLowerCase())
    .digest("hex")
    .slice(0, 16);
  return `write:subscribe-address:${digest}`;
}

interface Mail {
  apiKey: string;
  from: string;
}

async function sendConfirmEmail(
  { apiKey, from }: Mail,
  signup: Signup,
  url: string,
): Promise<boolean> {
  const copy = signup.locale === "pt-BR" ? COPY["pt-BR"] : COPY.en;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [signup.email],
        subject: copy.subject,
        text: copy.text(url, linkTtlHours()),
      }),
      signal: AbortSignal.timeout(EMAIL_TIMEOUT_MS),
    });
    return res.ok;
  } catch (_err) {
    return false;
  }
}

// False when an email was due and could not be sent. A request over the
// address's cooldown or daily cap counts as sent.
export async function requestConfirmation(
  sql: QuerySql | null,
  mail: Mail,
  secret: string,
  signup: Signup,
): Promise<boolean> {
  const bucket = addressBucket(signup.email, secret);
  const { resend_cooldown_seconds: cooldown, daily_emails_per_address: daily } =
    TRANQUILO_CONFIG.subscribe;
  if (sql) {
    const take = async (key: string, capacity: number, refill: number) =>
      ((await sql.query(ACQUIRE_SQL, [key, 1, capacity, refill])) as unknown[])
        .length > 0;
    try {
      if (!(await take(bucket, 1, 1 / cooldown))) return true;
      if (!(await take(`${bucket}:day`, daily, daily / 86_400))) return true;
    } catch (_err) {
      // The visitor budget has already been charged.
    }
  }
  const url = confirmUrl(sealSignup(signup, secret), signup.locale);
  if (await sendConfirmEmail(mail, signup, url)) return true;
  await sql
    ?.query("DELETE FROM visitor_fetch_state WHERE ip = $1", [bucket])
    .catch(() => {});
  // A failed send does not count toward the cap.
  await sql
    ?.query(
      "UPDATE visitor_fetch_state SET tokens = LEAST(capacity, tokens + 1) WHERE ip = $1",
      [`${bucket}:day`],
    )
    .catch(() => {});
  return false;
}
