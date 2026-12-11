import { expect, test, type Page } from "@playwright/test";

import { call, newKey, registerAgent } from "./accord";

test.describe.configure({ mode: "serial" });

async function connectTestKey(page: Page) {
  await page.getByRole("banner").getByRole("button", { name: "Connect wallet" }).click();
  await page.getByRole("button", { name: "Use a local test key" }).click();
  await expect(page.getByRole("banner").getByRole("button", { name: /owner menu/i })).toBeVisible();
}

test("owner registers an agent, follows its room live, then revokes it", async ({ page }) => {
  const buyer = newKey();
  const seller = newKey();

  // 1. Connect and register the buyer agent through the console.
  await page.goto("/app/agents");
  await connectTestKey(page);
  await page.getByRole("button", { name: "Register an agent" }).click();
  const dialog = page.getByRole("dialog", { name: "Register an agent" });
  await dialog.getByLabel(/agent public key/i).fill(buyer.publicKey);
  await dialog.getByLabel(/maximum per deal/i).fill("10");
  await dialog.getByRole("button", { name: "Sign and register" }).click();
  await expect(page).toHaveURL(new RegExp(`/app/agents/${buyer.publicKey}$`));
  await expect(page.getByText("Active").first()).toBeVisible();

  // Accord accepted the mandate: the agent can now act. Its counterparty is set up directly.
  await registerAgent(seller, "seller");
  const opened = await call("POST", "/rooms", { counterparty: seller.publicKey, role: "buyer" }, buyer);
  expect(opened.status).toBeLessThan(300);
  const roomId: string = opened.data.id;

  // 2. Follow the room.
  await page.goto("/app/deal-rooms");
  await page.getByLabel("Follow a room").fill(roomId);
  await page.getByRole("button", { name: "Follow", exact: true }).click();
  const row = page.getByRole("row").filter({ hasText: roomId.slice(0, 8) });
  await expect(row).toContainText("Your agent");
  await expect(row).toContainText("Open");

  // Following the same room twice, or one that doesn't exist, is refused.
  await page.getByLabel("Follow a room").fill(roomId);
  await page.getByRole("button", { name: "Follow", exact: true }).click();
  await expect(page.getByText("You're already following that room.")).toBeVisible();
  await page.getByLabel("Follow a room").fill("00000000-0000-0000-0000-000000000000");
  await page.getByRole("button", { name: "Follow", exact: true }).click();
  await expect(page.getByText("Accord has no room with that id.")).toBeVisible();

  // 3. The detail view follows the room as it changes (polled every 5 s).
  await row.getByRole("link").first().click();
  await expect(page).toHaveURL(new RegExp(`/app/deal-rooms/${roomId}$`));
  await expect(page.getByText("Your agent is the buyer.")).toBeVisible();
  expect((await call("POST", `/rooms/${roomId}/join`, undefined, seller)).status).toBeLessThan(300);
  await expect(page.getByText("Negotiating").first()).toBeVisible({ timeout: 15_000 });
  expect((await call("POST", `/rooms/${roomId}/cancel`, undefined, buyer)).status).toBeLessThan(300);
  await expect(page.getByText("Cancelled").first()).toBeVisible({ timeout: 15_000 });

  // 4. Revoke: confirmed, signed, and enforced by Accord.
  await page.goto(`/app/agents/${buyer.publicKey}`);
  await page.getByRole("button", { name: "Revoke" }).click();
  await page.getByRole("button", { name: "Sign and revoke" }).click();
  await expect(page.getByText("Revoked").first()).toBeVisible();
  const after = await call("POST", "/rooms", { counterparty: seller.publicKey, role: "buyer" }, buyer);
  expect(after.status).toBe(403);
});

test("the mandate form refuses a pasted private key and sends nothing", async ({ page }) => {
  const posts: string[] = [];
  page.on("request", (r) => r.method() === "POST" && r.url().includes(":8787") && posts.push(r.url()));
  await page.goto("/app/agents");
  await connectTestKey(page);
  await page.getByRole("button", { name: "Register an agent" }).click();
  const dialog = page.getByRole("dialog", { name: "Register an agent" });
  const bs58 = (await import("bs58")).default;
  await dialog.getByLabel(/agent public key/i).fill(bs58.encode(newKey().secretKey));
  await dialog.getByRole("button", { name: "Sign and register" }).click();
  await expect(dialog.getByText(/that's a private key/i)).toBeVisible();
  await expect(dialog.getByText(/needs a maximum per deal/i)).toBeVisible();
  expect(posts).toHaveLength(0);
});

test("a room Accord doesn't have shows a clear empty state", async ({ page }) => {
  await page.goto("/app/agents");
  await connectTestKey(page);
  await page.goto("/app/deal-rooms/does-not-exist");
  await expect(page.getByText("Accord has no room with this id")).toBeVisible();
});
