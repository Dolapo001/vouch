import { expect, test } from "@playwright/test";

test("marketing nav reaches every section and the docs", async ({ page }) => {
  await page.goto("/");
  // The scroll stories add height just after load; anchors resolve once it settles.
  await page.waitForLoadState("networkidle");
  const nav = page.getByRole("navigation", { name: "Primary" });
  for (const [label, id] of [
    ["Protocol", "protocol"],
    ["How it works", "how-it-works"],
    ["Security", "security"],
    ["Developers", "developers"],
  ]) {
    await nav.getByRole("link", { name: label }).click();
    await expect(page.locator(`#${id}`)).toBeInViewport();
  }
  await nav.getByRole("link", { name: "Documentation" }).click();
  await expect(page).toHaveURL(/\/app\/developer$/);
  await expect(page.getByRole("heading", { level: 1, name: "Developer" })).toBeVisible();
});

test("privacy is described as planned, not live", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Not private yet/ })).toBeVisible();
  await expect(page.getByText("privacy is planned", { exact: false }).first()).toBeVisible();
});

test("the deal simulator steps forward and stays labelled as a simulation", async ({ page }) => {
  await page.goto("/simulator");
  await expect(page.getByText("Simulation", { exact: true })).toBeVisible();
  await expect(page.getByText("Stage 1 of 9")).toBeVisible();
  await page.getByRole("button", { name: /next stage/i }).click();
  await expect(page.getByText("Stage 2 of 9")).toBeVisible();
  await page.getByRole("radio", { name: "Seller" }).click();
  await expect(page.getByRole("radio", { name: "Seller" })).toHaveAttribute("aria-checked", "true");
});

test("every console page loads from the sidebar", async ({ page }) => {
  await page.goto("/app");
  const nav = page.getByRole("navigation", { name: "Application" });
  for (const label of ["Deal Rooms", "Agents", "Developer", "Settings", "Overview"]) {
    await nav.getByRole("link", { name: label }).click();
    await expect(page.getByRole("heading", { level: 1, name: label })).toBeVisible();
  }
});

test("developer docs anchors work", async ({ page }) => {
  await page.goto("/app/developer");
  await page
    .getByRole("navigation", { name: "Developer documentation" })
    .getByRole("link", { name: "MCP server" })
    .click();
  await expect(page.locator("#mcp")).toBeInViewport();
  await expect(page.getByText("accept_agreement").first()).toBeVisible();
});

test("unknown pages return 404 with a way back", async ({ page }) => {
  const res = await page.goto("/no-such-page");
  expect(res?.status()).toBe(404);
  await page.getByRole("link", { name: "Open the console" }).click();
  await expect(page).toHaveURL(/\/app$/);
});

test("security headers are sent", async ({ request }) => {
  const res = await request.get("/app");
  const h = res.headers();
  expect(h["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(h["content-security-policy"]).toContain("connect-src 'self' http://127.0.0.1:8787");
  expect(h["x-content-type-options"]).toBe("nosniff");
  expect(h["x-powered-by"]).toBeUndefined();
});
