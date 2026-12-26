// A shared work's link lands on that work. The feed is what's behind it,
// so its first page must not hold up the detail panel, and the work must
// not be looked up twice before the panel can open.

import type { Page, Route } from "@playwright/test";
import { expect, test } from "@playwright/test";
import { ITEMS, stubBackend } from "./harness.mts";

const target = ITEMS[0];
const targetKey = `${target.source}:${target.id}`;

// Left pending, never fulfilled: a feed page that has not arrived yet.
async function holdFeedPages(page: Page) {
  await page.route(/\/api\/items\?.*order=shuffle/, (_route: Route) => {});
}

async function gotoShareLink(page: Page) {
  await page.goto(`/v/${encodeURIComponent(`${target.source}-${target.id}`)}`);
}

test("opens the detail panel before the feed's first page arrives", async ({
  page,
}) => {
  await stubBackend(page);
  await holdFeedPages(page);
  await gotoShareLink(page);
  const detail = page.locator("#detailModal");
  await expect(detail).toHaveClass(/open/);
  await expect(detail).toContainText(target.title);
});

test("looks the shared work up once", async ({ page }) => {
  await stubBackend(page);
  const lookups: string[] = [];
  page.on("request", (req) => {
    const url = new URL(req.url());
    if (
      url.pathname === "/api/items" &&
      url.searchParams.getAll("keys").includes(targetKey)
    ) {
      lookups.push(req.url());
    }
  });
  await gotoShareLink(page);
  await expect(page.locator("#detailModal")).toHaveClass(/open/);
  await page.waitForFunction(() => (window.__tranquiloFeedRenders || 0) > 0);
  await expect(page.locator("#feed .slide").nth(1)).toBeAttached();
  expect(lookups).toHaveLength(1);
});

test("keeps the scroll cue hidden while the feed is still loading", async ({
  page,
}) => {
  await stubBackend(page);
  await holdFeedPages(page);
  await gotoShareLink(page);
  await expect(page.locator("#detailModal")).toHaveClass(/open/);
  await expect(page.locator("#scrollHint")).toHaveClass(/hidden/);
});
