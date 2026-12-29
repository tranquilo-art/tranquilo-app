// Only the emailed confirmation may put an unsubscribed address back on the
// list; entering it in a form must not.
import type { VercelRequest, VercelResponse } from "@vercel/node";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import handler from "../api/subscribe.ts";
import { sealSignup } from "../lib/subscribe-confirm.ts";

type MockRes = {
  statusCode: number;
  body: unknown;
  headers: Record<string, unknown>;
  setHeader(k: string, v: unknown): void;
  json(payload: unknown): MockRes;
};

function mockRes(): MockRes {
  return {
    statusCode: 0,
    body: null,
    headers: {},
    setHeader(k, v) {
      this.headers[k] = v;
    },
    json(payload) {
      this.body = payload;
      return this;
    },
  };
}

type Lookup = { ok: boolean; status: number; json: () => Promise<unknown> };
type CreateBody = { unsubscribed: boolean };

// What the contact lookup returns, and every create-contact body sent.
let lookup: Lookup;
let creates: CreateBody[];

function found(contact: unknown): Lookup {
  return { ok: true, status: 200, json: async () => contact };
}

beforeEach(() => {
  lookup = { ok: false, status: 404, json: async () => ({}) };
  creates = [];
  process.env.RESEND_API_KEY = "test-key";
  vi.stubEnv("RESEND_FROM_EMAIL", "news@example.org");
  vi.stubEnv("ITEMS_CURSOR_SECRET", "test-secret");
  vi.stubGlobal(
    "fetch",
    vi.fn(async (_url: string, init?: RequestInit) => {
      if ((init?.method || "GET") === "GET") return lookup;
      creates.push(JSON.parse(String(init?.body)));
      return { ok: true, status: 200, text: async () => "" };
    }),
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
  delete process.env.RESEND_API_KEY;
  vi.unstubAllEnvs();
});

async function post() {
  const res = mockRes();
  const req = {
    method: "POST",
    body: {
      token: sealSignup(
        { email: "a@example.com", source: "newsletter_submit", locale: null },
        "test-secret",
      ),
    },
  };
  await handler(
    req as unknown as VercelRequest,
    res as unknown as VercelResponse,
  );
  return res;
}

describe("subscribe and an existing unsubscribe", () => {
  it("subscribes a first-time signup", async () => {
    const res = await post();
    expect(res.statusCode).toBe(200);
    expect(creates.at(-1)?.unsubscribed).toBe(false);
  });

  it("resubscribes an address that confirms again", async () => {
    lookup = found({ unsubscribed: true, properties: {} });
    const res = await post();
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ ok: true });
    expect(creates.at(-1)?.unsubscribed).toBe(false);
  });

  it("writes nothing when the lookup fails", async () => {
    lookup = { ok: false, status: 500, json: async () => ({}) };
    const res = await post();
    expect(res.statusCode).toBe(500);
    expect(creates).toEqual([]);
  });
});
