import { vi } from "vitest";

// Lets tests stub global fetch for origin requests.
vi.mock("../lib/pinned-fetch.ts", () => ({
  pinnedFetch: (
    url: string,
    init: { headers: Record<string, string>; signal: AbortSignal },
  ) =>
    fetch(url, {
      headers: init.headers,
      signal: init.signal,
      redirect: "manual",
    }),
}));
