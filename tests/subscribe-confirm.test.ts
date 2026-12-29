import type { VercelRequest, VercelResponse } from "@vercel/node";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { TRANQUILO_CONFIG } from "../lib/config.generated.ts";
import { openSignup, sealSignup } from "../lib/subscribe-confirm.ts";
import { makeSql } from "./helpers/pg.ts";

const db = vi.hoisted(() => ({ sql: null as unknown }));
vi.mock("../lib/db.ts", () => ({ getSql: () => db.sql }));
const reportProblem = vi.hoisted(() => vi.fn());
vi.mock("../lib/sentry.ts", () => ({ reportProblem, reportError: vi.fn() }));

const { default: handler } = await import("../api/subscribe.ts");

const SECRET = "test-secret";
const SIGNUP = {
  email: "mel@example.org",
  source: "pro_waitlist",
  locale: "pt-BR",
};
let sql: Awaited<ReturnType<typeof makeSql>>;
interface Sent {
  url: string;
  body: { text?: string };
}
let sent: Sent[];

beforeEach(async () => {
  sql = await makeSql([
    "035_visitor_rate_state.sql",
    "060_visitor_budget_events.sql",
    "061_visitor_state_hashed_keys.sql",
    "065_visitor_spent.sql",
  ]);
  db.sql = sql;
  sent = [];
  vi.stubEnv("RESEND_API_KEY", "re_test");
  vi.stubEnv("RESEND_FROM_EMAIL", "news@example.org");
  vi.stubEnv("ITEMS_CURSOR_SECRET", SECRET);
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string, init?: RequestInit) => {
      if (!init?.body) return new Response("{}", { status: 404 });
      sent.push({ url, body: JSON.parse(String(init.body)) });
      return new Response("{}", { status: 200 });
    }),
  );
});

afterEach(async () => {
  await sql.$close();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

async function post(body: unknown, ip = "203.0.113.1") {
  const res = {
    statusCode: 0,
    body: undefined as unknown,
    setHeader() {},
    json(payload: unknown) {
      res.body = payload;
    },
  };
  await handler(
    {
      method: "POST",
      body,
      headers: { "x-forwarded-for": ip },
    } as unknown as VercelRequest,
    res as unknown as VercelResponse,
  );
  return res;
}

const contacts = () => sent.filter((s) => s.url.endsWith("/contacts"));
const emails = () => sent.filter((s) => s.url.endsWith("/emails"));

describe("signup confirmation", () => {
  it("adds the contact only after the emailed link is confirmed", async () => {
    expect((await post(SIGNUP)).statusCode).toBe(200);
    expect(contacts()).toEqual([]);
    const link = /https:\S+/.exec(emails()[0].body.text ?? "")?.[0] ?? "";
    const url = new URL(link);
    expect(url.pathname).toBe("/pages/pt-BR/confirm.html");
    expect(link).not.toContain("mel");

    const token = url.hash.slice("#t=".length);
    expect((await post({ token })).statusCode).toBe(200);
    expect(contacts()[0].body).toMatchObject({
      email: SIGNUP.email,
      unsubscribed: false,
      properties: { source: "pro_waitlist", locale: "pt-BR" },
    });
  });

  it("sends one email per address within the cooldown", async () => {
    for (const ip of ["203.0.113.1", "203.0.113.2"])
      expect((await post(SIGNUP, ip)).statusCode).toBe(200);
    expect(emails()).toHaveLength(1);
  });

  it("caps the emails one address gets in a day", async () => {
    const cap = TRANQUILO_CONFIG.subscribe.daily_emails_per_address;
    for (let i = 0; i <= cap; i++) {
      await sql.query(
        "UPDATE visitor_fetch_state SET last_refill = now() - interval '2 minutes' " +
          "WHERE ip LIKE 'write:subscribe-address:%' AND ip NOT LIKE '%:day'",
      );
      expect((await post(SIGNUP, `203.0.113.${i + 1}`)).statusCode).toBe(200);
    }
    expect(emails()).toHaveLength(cap);
  });

  it("refuses a signup when no sender is set", async () => {
    vi.stubEnv("RESEND_FROM_EMAIL", "");
    expect((await post(SIGNUP)).statusCode).toBe(500);
    expect(sent).toEqual([]);
    expect(reportProblem).toHaveBeenCalledWith(
      "subscribe.not_configured",
      "subscribe: RESEND_FROM_EMAIL is not set",
    );
  });

  it("does not count a failed send toward the daily cap", async () => {
    const accept = globalThis.fetch;
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response("{}", { status: 500 })),
    );
    for (let i = 0; i < 8; i++)
      expect((await post(SIGNUP, `203.0.113.${i + 1}`)).statusCode).toBe(502);
    vi.stubGlobal("fetch", accept);
    expect((await post(SIGNUP)).statusCode).toBe(200);
    expect(emails()).toHaveLength(1);
  });

  it("refuses an altered or expired token", async () => {
    const good = sealSignup(SIGNUP, SECRET);
    const altered = `${good.slice(0, -2)}${good.endsWith("AA") ? "BB" : "AA"}`;
    const hours = TRANQUILO_CONFIG.subscribe.link_ttl_hours;
    const old = sealSignup(SIGNUP, SECRET, Date.now() - hours * 3600_000 - 1);
    for (const token of [altered, old, "junk", sealSignup(SIGNUP, "other")])
      expect((await post({ token })).statusCode).toBe(400);
    expect(contacts()).toEqual([]);
  });

  it("round-trips a signup", () => {
    expect(openSignup(sealSignup(SIGNUP, SECRET), SECRET)).toEqual(SIGNUP);
  });
});
