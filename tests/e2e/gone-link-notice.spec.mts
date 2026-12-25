// A shared link to something no longer in Tranquilo lands on the feed with
// ?gone=; the feed says what was lost, once, without the share banner.

import { expect, test } from "@playwright/test";
import { gotoFeed } from "./harness.mts";

const notice = "#goneNotice";

for (const kind of ["storyline", "shelf", "artwork"]) {
  test(`a dead ${kind} link explains itself over the feed`, async ({
    page,
  }) => {
    await gotoFeed(page, `?gone=${kind}`);
    await expect(page.locator(notice)).toBeVisible();
    await expect(page.locator(notice)).toHaveAttribute("data-kind", kind);
    await expect(page.locator(`${notice} .gone-notice-text`)).not.toBeEmpty();
    await expect(page.locator("#feed .slide").first()).toBeVisible();
  });
}

test("opens on the first work, with the intro still above it", async ({
  page,
}) => {
  await gotoFeed(page, "?gone=storyline");
  // The feed scrolls smoothly, so the landing settles over a few frames.
  await expect
    .poll(() =>
      page.evaluate(() => {
        const feed = document.getElementById("feed")!;
        const first = feed.children[0] as HTMLElement;
        const second = feed.children[1] as HTMLElement;
        return {
          introFirst: first.classList.contains("intro"),
          onSecond: Math.abs(feed.scrollTop - second.offsetTop) < 2,
        };
      }),
    )
    .toEqual({ introFirst: true, onSecond: true });
});

test("an ordinary visit still opens on the intro", async ({ page }) => {
  await gotoFeed(page);
  expect(
    await page.evaluate(() => document.getElementById("feed")!.scrollTop),
  ).toBe(0);
});

test("each kind says something different", async ({ page }) => {
  const texts = new Set<string>();
  for (const kind of ["storyline", "shelf", "artwork"]) {
    await gotoFeed(page, `?gone=${kind}`);
    texts.add(
      (await page.locator(`${notice} .gone-notice-text`).textContent()) || "",
    );
  }
  expect(texts.size).toBe(3);
});

test("never shows alongside the share banner", async ({ page }) => {
  await gotoFeed(page, "?gone=storyline");
  await expect(page.locator(notice)).toBeVisible();
  await expect(page.locator("#shareBanner")).toBeHidden();
});

test("leaves the address clean, so a reload does not repeat it", async ({
  page,
}) => {
  await gotoFeed(page, "?gone=storyline");
  await expect(page.locator(notice)).toBeVisible();
  expect(new URL(page.url()).searchParams.has("gone")).toBe(false);
  await page.reload();
  await page.waitForFunction(() => (window.__tranquiloFeedRenders || 0) > 0);
  await expect(page.locator(notice)).toBeHidden();
});

test("can be dismissed", async ({ page }) => {
  await gotoFeed(page, "?gone=artwork");
  await page.locator(`${notice} .gone-notice-close`).click();
  await expect(page.locator(notice)).toBeHidden();
});

test("ignores a value it does not recognise", async ({ page }) => {
  await gotoFeed(page, "?gone=<b>x</b>");
  await expect(page.locator(notice)).toBeHidden();
});
