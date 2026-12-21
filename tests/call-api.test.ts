import { describe, expect, it, vi } from "vitest";

const seen: { url: string; init?: RequestInit }[] = [];
const state = { failures: 0 };

vi.mock("../setup.ts", () => ({
  $api: async () => {
    if (state.failures > 0) {
      state.failures -= 1;
      throw new Error("setup failed");
    }
    return {
      resolver: {
        urlFor: ({ path, query }: { path: string; query: URLSearchParams }) =>
          `${path}?${query.toString()}`,
      },
      fetch: async (url: string, init?: RequestInit) => {
        seen.push({ url, init });
        return new Response("ok");
      },
    };
  },
}));

import { callApi, warmApi } from "../src/lib/callApi";

describe("callApi", () => {
  it("retries setup after a failure instead of caching it", async () => {
    state.failures = 1;
    await expect(callApi("/api/items")).rejects.toThrow("setup failed");
    await expect(callApi("/api/items")).resolves.toBeInstanceOf(Response);
  });

  it("keeps the path and every repeated query value", async () => {
    seen.length = 0;
    await callApi("/api/items?a=1&a=2&q=x%2Fy", { method: "POST" });
    expect(seen[0].url).toBe("/api/items?a=1&a=2&q=x%2Fy");
    expect(seen[0].init?.method).toBe("POST");
  });

  it("reuses the client started by warmApi", async () => {
    state.failures = 0;
    warmApi();
    await expect(callApi("/api/items")).resolves.toBeInstanceOf(Response);
  });

  it("does not cache a failed warm-up", async () => {
    vi.resetModules();
    state.failures = 1;
    const fresh = await import("../src/lib/callApi");
    fresh.warmApi();
    await expect(fresh.callApi("/api/items")).rejects.toThrow("setup failed");
    await expect(fresh.callApi("/api/items")).resolves.toBeInstanceOf(Response);
  });
});
