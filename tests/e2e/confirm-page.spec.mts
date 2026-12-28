// pages/confirm.html: an emailed signup link needs a press of the button.

import { expect, test } from "@playwright/test";

test("Confirm: nothing is sent until the button is pressed", async ({
  page,
}) => {
  const bodies: unknown[] = [];
  await page.route("**/cloudflareinsights.com/**", (route) => route.abort());
  await page.route("**/api/subscribe", (route) => {
    bodies.push(route.request().postDataJSON());
    return route.fulfill({ status: 200, json: { ok: true } });
  });
  await page.goto("/pages/confirm.html#t=abc");
  await expect(page.locator("#confirmBtn")).toBeVisible();
  expect(page.url()).not.toContain("abc");
  expect(bodies).toEqual([]);

  await page.locator("#confirmBtn").click();
  await expect(page.locator("#confirmDone")).toBeVisible();
  expect(bodies).toEqual([{ token: "abc" }]);
});

test("Confirm: an expired link says so", async ({ page }) => {
  await page.route("**/cloudflareinsights.com/**", (route) => route.abort());
  await page.route("**/api/subscribe", (route) =>
    route.fulfill({ status: 400, json: { error: "x" } }),
  );
  await page.goto("/pages/pt-BR/confirm.html#t=old");
  await page.locator("#confirmBtn").click();
  await expect(page.locator("#confirmExpired")).toBeVisible();
});
