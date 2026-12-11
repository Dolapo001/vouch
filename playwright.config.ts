import { defineConfig, devices } from "@playwright/test";

/**
 * Journeys run against the production build and a LOCAL Accord server
 * (mock escrow, no money). Never point these at the hosted server.
 * ACCORD_DIR: path to the Accord repo (default ../accord).
 */
const ACCORD_URL = "http://127.0.0.1:8787";
const accordDir = process.env.ACCORD_DIR ?? "../accord";

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: false,
  workers: 1,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? "github" : "list",
  timeout: 60_000,
  use: { baseURL: "http://localhost:3000", trace: "retain-on-failure" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] }, testMatch: /layout\.spec\.ts/ },
  ],
  webServer: [
    {
      command: `cd ${JSON.stringify(accordDir)} && CORS_ORIGINS=http://localhost:3000 npm run dev`,
      url: `${ACCORD_URL}/health`,
      reuseExistingServer: true,
      timeout: 60_000,
    },
    {
      command: "npm run build && npm run start",
      url: "http://localhost:3000",
      reuseExistingServer: true,
      timeout: 300_000,
      env: { NEXT_PUBLIC_ACCORD_API_URL: ACCORD_URL },
    },
  ],
});
