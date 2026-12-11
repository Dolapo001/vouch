import { expect, test } from "@playwright/test";

const pages = ["/", "/simulator", "/app", "/app/agents", "/app/deal-rooms", "/app/developer", "/app/settings"];

for (const path of pages) {
  test(`no sideways scrolling on ${path}`, async ({ page }) => {
    await page.goto(path);
    await page.waitForLoadState("networkidle");
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

test("reduced motion: no WebGL hero, content visible", async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page.waitForTimeout(1500);
  expect(await page.locator("canvas").count()).toBe(0);
  await page.locator("#security").scrollIntoViewIfNeeded();
  await expect(page.getByRole("heading", { name: /Not private yet/ })).toBeVisible();
  await ctx.close();
});
