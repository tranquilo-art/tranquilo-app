import http from "node:http";
import type { AddressInfo } from "node:net";
import { deflateRawSync, deflateSync, gzipSync } from "node:zlib";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";

vi.unmock("../lib/pinned-fetch.ts");
const { pinnedFetch } = await import("../lib/pinned-fetch.ts");

const hosts: string[] = [];
const server = http.createServer((req, res) => {
  hosts.push(String(req.headers.host));
  if (req.url === "/moved") {
    res.writeHead(302, { location: "/elsewhere" });
    return res.end();
  }
  if (req.url === "/gzip") {
    res.writeHead(200, { "content-encoding": "gzip" });
    return res.end(gzipSync("packed"));
  }
  if (req.url === "/deflate" || req.url === "/raw-deflate") {
    const pack = req.url === "/deflate" ? deflateSync : deflateRawSync;
    res.writeHead(200, { "content-encoding": "deflate" });
    return res.end(pack("packed"));
  }
  if (req.url === "/cut") {
    res.writeHead(200);
    return res.write("part", () => res.socket?.destroy());
  }
  res.end("plain");
});
let port: number;

beforeAll(async () => {
  await new Promise<void>((done) => server.listen(0, "127.0.0.1", done));
  port = (server.address() as AddressInfo).port;
});
afterAll(() => new Promise((done) => server.close(done)));

// .invalid never resolves, so only the given address can answer.
const get = (path: string, signal = new AbortController().signal) =>
  pinnedFetch(`http://origin.invalid:${port}${path}`, {
    addresses: [{ address: "127.0.0.1", family: 4 }],
    headers: {},
    signal,
  });

describe("pinnedFetch", () => {
  it("connects to the given address and keeps the host name", async () => {
    const res = await get("/");
    expect(await res.text()).toBe("plain");
    expect(hosts.at(-1)).toBe(`origin.invalid:${port}`);
  });

  it("returns a redirect without following it", async () => {
    const res = await get("/moved");
    expect(res.status).toBe(302);
    expect(res.headers.get("location")).toBe("/elsewhere");
    await res.body?.cancel();
  });

  it("decodes a compressed body", async () => {
    expect(await (await get("/gzip")).text()).toBe("packed");
  });

  it.each(["/deflate", "/raw-deflate"])("decodes %s", async (path) => {
    expect(await (await get(path)).text()).toBe("packed");
  });

  it("fails a body that is cut off", async () => {
    const res = await get("/cut");
    await expect(res.text()).rejects.toThrow();
  });

  it("rejects once aborted", async () => {
    await expect(get("/", AbortSignal.abort())).rejects.toThrow();
  });
});
