// A visitor who lands on a shared storyline or artwork sees the overlay, not
// the share banner behind it, so both overlays carry their own quiet
// Patreon link: once, at the end, after the art and its information.

import type { Page, Route } from "@playwright/test";
import { expect, test } from "@playwright/test";
import { TRANQUILO_CONFIG } from "../../src/data/config.generated.ts";
import {
  fixtureStoryline,
  gotoArtwork,
  gotoStoryline,
  ITEMS,
} from "./harness.mts";

const configured = Boolean(TRANQUILO_CONFIG.patreon.url);
const DONATIONS_GATE = "[data-donations]{display:none !important}";

type Tracked = { event_name?: string; props?: Record<string, unknown> };

async function captureTrack(page: Page) {
  const posted: Tracked[] = [];
  await page.route("**/api/track**", (route: Route) => {
    posted.push(JSON.parse(route.request().postData() || "{}"));
    return route.fulfill({ status: 204, body: "" });
  });
  return posted;
}

async function stubPatreon(page: Page) {
  await page
    .context()
    .route(/^https:\/\/(www\.)?patreon\.com\//, (route) =>
      route.fulfill({ status: 200, body: "" }),
    );
}

async function expectOpensPatreonAndCounts(
  page: Page,
  posted: Tracked[],
  link: ReturnType<Page["locator"]>,
  source: string,
) {
  await expect(link).toHaveAttribute("target", "_blank");
  await expect(link).toHaveAttribute("rel", /\bnoopener\b/);
  await expect(link).toHaveAttribute("href", TRANQUILO_CONFIG.patreon.url);
  await stubPatreon(page);
  const tab = page.context().waitForEvent("page");
  await link.click();
  await (await tab).close();
  await expect
    .poll(() =>
      posted.filter(
        (e) =>
          e.event_name === "cta_click" &&
          e.props?.cta === "patreon" &&
          e.props?.source === source,
      ),
    )
    .toHaveLength(1);
}

// Registered after navigating: the harness stubs /api/track too, and
// Playwright gives the most recent route priority.
// The overlays sit under one work, so the link names Tranquilo and is ruled off.
async function expectSetApartFromTheWork(link: ReturnType<Page["locator"]>) {
  await expect(link).toContainText("Tranquilo");
  const rule = await link.evaluate(
    (a) => getComputedStyle(a.parentElement as Element).borderTopWidth,
  );
  expect(parseFloat(rule)).toBeGreaterThan(0);
}

async function openStoryline(page: Page) {
  const storyline = fixtureStoryline();
  const view = await gotoStoryline(page, storyline.id);
  await expect(
    view.locator(".storyline-chapter-page img").first(),
  ).toBeVisible();
  const posted = await captureTrack(page);
  return { posted, view };
}

async function openDetail(page: Page) {
  const item = ITEMS.find(
    (i: { title?: string; url?: string }) => i.title && i.url,
  );
  await gotoArtwork(page, item.source || "met", item.id);
  const posted = await captureTrack(page);
  await page
    .locator(`#feed .slide[data-slug$="-${String(item.id)}"] .art-title-btn`)
    .first()
    .click();
  const detail = page.locator("#detailModal");
  await expect(detail).toHaveClass(/open/);
  return { posted, detail };
}

test.describe("with a Patreon address configured", () => {
  test.skip(!configured, "config.toml has no Patreon address");

  test("a storyline links to Patreon on its last chapter only", async ({
    page,
  }) => {
    const { posted, view } = await openStoryline(page);
    const chapters = view.locator(".storyline-chapter-page");
    const count = await chapters.count();
    await expect(view.locator("a.patreon-text-link")).toHaveCount(1);
    const link = chapters.nth(count - 1).locator("a.patreon-text-link");
    await expect(link).toHaveCount(1);
    // Under the caption, not ahead of the art or its text.
    const below = await chapters.nth(count - 1).evaluate((pageEl) => {
      const caption = pageEl.querySelector(".storyline-chapter-caption");
      const a = pageEl.querySelector("a.patreon-text-link");
      return (
        !!caption &&
        !!a &&
        !!(
          caption.compareDocumentPosition(a) & Node.DOCUMENT_POSITION_FOLLOWING
        )
      );
    });
    expect(below).toBe(true);
    await expectSetApartFromTheWork(link);
    await link.scrollIntoViewIfNeeded();
    await expectOpensPatreonAndCounts(page, posted, link, "storyline_end");
  });

  test("the details panel links to Patreon after everything else", async ({
    page,
  }) => {
    const { posted, detail } = await openDetail(page);
    const body = detail.locator(".d-body").first();
    const link = body.locator("a.patreon-text-link");
    await expect(link).toHaveCount(1);
    const last = await body.evaluate((el) => {
      const a = el.querySelector("a.patreon-text-link");
      const actions = el.querySelector(".detail-actions");
      return (
        !!a &&
        !!actions &&
        !!(
          actions.compareDocumentPosition(a) & Node.DOCUMENT_POSITION_FOLLOWING
        ) &&
        !actions.contains(a)
      );
    });
    expect(last).toBe(true);
    await expectSetApartFromTheWork(link);
    await link.scrollIntoViewIfNeeded();
    await expectOpensPatreonAndCounts(page, posted, link, "artwork_details");
  });

  test("closing donations hides both links", async ({ page }) => {
    const { view } = await openStoryline(page);
    await page.addStyleTag({ content: DONATIONS_GATE });
    await expect(view.locator("a.patreon-text-link")).toBeHidden();

    const { detail } = await openDetail(page);
    await page.addStyleTag({ content: DONATIONS_GATE });
    await expect(detail.locator("a.patreon-text-link").first()).toBeHidden();
  });
});

test.describe("without a Patreon address", () => {
  test.skip(configured, "config.toml has a Patreon address");

  test("neither overlay shows a Patreon link", async ({ page }) => {
    const { view } = await openStoryline(page);
    await expect(view.locator("a.patreon-text-link")).toHaveCount(0);
    const { detail } = await openDetail(page);
    await expect(detail.locator("a.patreon-text-link")).toHaveCount(0);
  });
});
