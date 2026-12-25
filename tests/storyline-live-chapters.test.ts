// A storyline serves only the chapters whose artwork is live, and a
// storyline left with fewer than two is hidden everywhere it is served.
// The saved chapters are never touched, so releasing an artwork from
// quarantine brings its chapter back.
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import {
  checkHiddenStorylines,
  getStoryline,
  getStorylineIndex,
  getVisibleStorylineKeys,
} from "../lib/storylines.ts";
import { makeSql } from "./helpers/pg.ts";

type Sql = Awaited<ReturnType<typeof makeSql>>;
let sql: Sql;

const db = vi.hoisted(() => ({ sql: null as unknown }));
vi.mock("../lib/db.ts", () => ({ getSql: () => db.sql }));
vi.mock("../lib/sentry.ts", () => ({ Sentry: {}, reportError: vi.fn() }));
const { default: itemsHandler } = await import("../api/items.ts");

async function getItems(query: Record<string, string>) {
  const res = {
    statusCode: 200,
    body: null as { items?: { id: string }[] } | null,
    headers: {} as Record<string, string>,
    setHeader(k: string, v: string) {
      this.headers[k] = v;
    },
    json(payload: { items?: { id: string }[] }) {
      this.body = payload;
      return this;
    },
  };
  await itemsHandler({ method: "GET", query } as never, res as never);
  return res;
}

const ITEMS: [native_id: string, status: string, category: string][] = [
  ["1", "ok", "Painting"],
  ["2", "ok", "Painting"],
  ["3", "ok", "Painting"],
  ["4", "quarantined", "Painting"],
  ["5", "rejected", "Painting"],
  ["6", "ok", "Photography"],
  ["7", "delisted", "Painting"],
];

function chapters(...ids: (string | [string, string])[]) {
  return ids.map((ref, i) => {
    const [id, source] = Array.isArray(ref) ? ref : [ref, "met"];
    return {
      id,
      ...(source ? { source } : {}),
      position: i + 1,
      chapter_caption: `caption ${id}`,
    };
  });
}

async function addStoryline(id: string, cover: string, items: unknown[]) {
  await sql.query(
    "INSERT INTO storylines (id, title, type, tier, cover_item_id, intro_caption, items) VALUES ($1, $1, 'x', 'structural', $2, 'c', $3::jsonb)",
    [id, cover, JSON.stringify(items)],
  );
  await sql.query(
    "UPDATE items SET storyline_ids = array_append(coalesce(storyline_ids, '{}'), $1) WHERE native_id = ANY($2)",
    [id, (items as { id: string }[]).map((c) => c.id)],
  );
}

beforeAll(async () => {
  sql = await makeSql([
    "001_items_schema.sql",
    "003_items_harmonization.sql",
    "004_items_rejected_state.sql",
    "005_items_search.sql",
    "006_items_region_alt.sql",
    "008_items_place_of_origin.sql",
    "017_items_shuffle_key.sql",
    "018_items_vocab.sql",
    "030_items_photograph_date.sql",
    "031_items_delisted_state.sql",
    "033_items_set_of_work_id.sql",
    "037_items_visual_metadata.sql",
    "038_items_palette_buckets.sql",
    "047_items_photographer.sql",
    "063_items_updated_at.sql",
    "019_storylines.sql",
  ]);
  db.sql = sql;
  for (const [nativeId, status, category] of ITEMS) {
    await sql.query(
      "INSERT INTO items (id, source, native_id, category, review_status) VALUES ($1, 'met', $2, $3, $4)",
      [`met:${nativeId}`, nativeId, category, status],
    );
  }
  await addStoryline("whole", "1", chapters("1", "2", "3"));
  await addStoryline("gap", "4", chapters("1", "4", "2"));
  await addStoryline("rejected", "1", chapters("1", "5"));
  await addStoryline("photo", "1", chapters("1", "6"));
  await addStoryline("delisted", "7", chapters("7", "1"));
  await addStoryline("missing", "1", chapters("1", "999"));
  await addStoryline("bare", "2", chapters(["1", ""], ["2", ""]));
});
afterAll(async () => {
  if (sql) await sql.$close();
});

describe("a storyline with every artwork live", () => {
  it("is served whole", async () => {
    const full = await getStoryline(sql, "whole");
    expect(full?.items.map((c) => c.id)).toEqual(["1", "2", "3"]);
  });

  it("matches chapters saved without a source", async () => {
    const full = await getStoryline(sql, "bare");
    expect(full?.items.map((c) => c.id)).toEqual(["1", "2"]);
  });
});

describe("a chapter whose artwork is not live", () => {
  it("is skipped, and the rest are renumbered in order", async () => {
    const full = await getStoryline(sql, "gap");
    expect(
      full?.items.map((c) => [c.id, c.position, c.chapter_caption]),
    ).toEqual([
      ["1", 1, "caption 1"],
      ["2", 2, "caption 2"],
    ]);
  });

  it("is skipped from the index too, renumbered the same way", async () => {
    const entry = (await getStorylineIndex(sql)).find((s) => s.id === "gap");
    expect(entry?.items.map((c) => [c.id, c.position])).toEqual([
      ["1", 1],
      ["2", 2],
    ]);
  });

  it("is never the cover", async () => {
    const full = await getStoryline(sql, "gap");
    const entry = (await getStorylineIndex(sql)).find((s) => s.id === "gap");
    expect(String(full?.cover_item_id)).toBe("1");
    expect(String(entry?.cover_item_id)).toBe("1");
    expect(full?.cover_source).toBe("met");
  });

  it("stays saved, so a release from quarantine brings it back", async () => {
    const [row] = await sql.query(
      "SELECT items FROM storylines WHERE id = 'gap'",
    );
    expect((row.items as unknown[]).length).toBe(3);

    await sql.query(
      "UPDATE items SET review_status = 'ok' WHERE native_id = '4'",
    );
    try {
      const full = await getStoryline(sql, "gap");
      expect(full?.items.map((c) => c.id)).toEqual(["1", "4", "2"]);
      expect(String(full?.cover_item_id)).toBe("4");
    } finally {
      await sql.query(
        "UPDATE items SET review_status = 'quarantined' WHERE native_id = '4'",
      );
    }
  });
});

describe("a storyline left with fewer than two live chapters", () => {
  const hidden = ["rejected", "photo", "delisted", "missing"];

  it("is not served", async () => {
    for (const id of hidden) {
      expect(await getStoryline(sql, id), id).toBeNull();
    }
  });

  it("is left out of the index", async () => {
    const ids = (await getStorylineIndex(sql)).map((s) => s.id);
    expect(ids.sort()).toEqual(["bare", "gap", "whole"]);
  });

  it("does not count toward the feed's storyline filter", async () => {
    const { sources, nativeIds } = await getVisibleStorylineKeys(sql);
    const keys = sources.map((source, i) => `${source}:${nativeIds[i]}`);
    // 5, 6 and 7 belong only to hidden storylines; 4 is a skipped chapter.
    expect([...new Set(keys)].sort()).toEqual(["met:1", "met:2", "met:3"]);
  });

  it("is what /api/items?has_storyline=1 serves", async () => {
    const res = await getItems({
      shape: "manifest",
      order: "shuffle",
      start: "0",
      has_storyline: "1",
    });
    expect(res.statusCode, JSON.stringify(res.body)).toBe(200);
    const ids = (res.body?.items ?? []).map((i) => String(i.id)).sort();
    expect(ids).toEqual(["1", "2", "3"]);
  });
});

describe("the daily alert", () => {
  it("names a storyline hidden by an artwork that changed in the last day", async () => {
    await sql.query(
      "UPDATE items SET updated_at = now() - interval '3 days' WHERE native_id <> '5'",
    );
    await sql.query(
      "UPDATE items SET updated_at = now() - interval '1 hour' WHERE native_id = '5'",
    );
    const alerts = await checkHiddenStorylines(sql);
    expect(alerts).toHaveLength(1);
    expect(alerts[0]).toContain("rejected");
  });

  it("stays quiet once that change is older than a day", async () => {
    await sql.query("UPDATE items SET updated_at = now() - interval '3 days'");
    expect(await checkHiddenStorylines(sql)).toEqual([]);
  });

  it("does not alert for a skipped chapter in a storyline that still shows", async () => {
    await sql.query(
      "UPDATE items SET updated_at = now() - interval '1 hour' WHERE native_id = '4'",
    );
    try {
      expect(await checkHiddenStorylines(sql)).toEqual([]);
    } finally {
      await sql.query(
        "UPDATE items SET updated_at = now() - interval '3 days'",
      );
    }
  });
});
