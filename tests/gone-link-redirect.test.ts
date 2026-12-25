// A shared link to something no longer in Tranquilo still answers 404, and
// its page sends the visitor to the feed with ?gone= naming what was lost,
// so the feed can say so instead of looking like the link just worked.
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { makeSql } from "./helpers/pg.ts";

const db: { sql: Awaited<ReturnType<typeof makeSql>> | null } = { sql: null };

vi.mock("../lib/db.ts", () => ({ getSql: () => db.sql }));
vi.mock("../lib/sentry.ts", () => ({ Sentry: {}, reportError: vi.fn() }));
vi.stubGlobal(
  "fetch",
  vi.fn(async () => {
    throw new Error("network disabled in tests");
  }),
);

const { default: pageHandler } = await import("../api/v/[slug].ts");

async function page(slug: string) {
  const res = {
    statusCode: 200,
    body: "",
    headers: {} as Record<string, string>,
    setHeader(name: string, value: string) {
      this.headers[name.toLowerCase()] = value;
    },
    end(body: string) {
      this.body = body;
    },
  };
  await pageHandler(
    {
      query: { slug },
      headers: { host: "tranquilo.art" },
      socket: {},
    } as never,
    res as never,
  );
  return res;
}

const goHref = (html: string) =>
  html.match(/<a id="go" href="([^"]*)"/)?.[1] ?? null;

beforeAll(async () => {
  db.sql = await makeSql([
    "001_items_schema.sql",
    "003_items_harmonization.sql",
    "004_items_rejected_state.sql",
    "005_items_search.sql",
    "006_items_region_alt.sql",
    "017_items_shuffle_key.sql",
    "031_items_delisted_state.sql",
    "038_items_palette_buckets.sql",
    "019_storylines.sql",
    "021_shelves.sql",
  ]);
  await db.sql.query(
    "INSERT INTO items (id, source, native_id, title, category, review_status, url) VALUES ('met:1', 'met', '1', 'Gone', 'Painting', 'delisted', 'https://www.metmuseum.org/art/collection/search/1')",
  );
});
afterAll(async () => {
  if (db.sql) await db.sql.$close();
});

describe("a shared link that no longer exists", () => {
  for (const [kind, slug] of [
    ["storyline", "s-no-such-storyline"],
    ["shelf", "shelf-no-such-shelf"],
    ["artwork", "met-999999"],
  ]) {
    it(`for a ${kind}, 404s and lands on the feed saying so`, async () => {
      const res = await page(slug);
      expect(res.statusCode).toBe(404);
      expect(goHref(res.body)).toBe(
        `https://tranquilo.art/index.html?gone=${kind}`,
      );
    });
  }

  it("still sends a delisted artwork to its museum page", async () => {
    const res = await page("met-1");
    expect(goHref(res.body)).toBe(
      "https://www.metmuseum.org/art/collection/search/1",
    );
  });
});
