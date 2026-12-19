import { defineConfig, devices } from "@playwright/test";

// Browser tests run against the production build (`npm run build` first): `npm test`.
const PORT = 3458;

const desktop = { width: 1440, height: 900 };
const phone = { width: 390, height: 844 };

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  reporter: "list",
  use: {
    baseURL: `http://localhost:${PORT}`,
  },
  projects: [
    // The content pages' words, checked without a browser.
    { name: "content", testMatch: /content\.spec\.ts/ },
    { name: "chromium-1440", testIgnore: /content\.spec\.ts/, use: { ...devices["Desktop Chrome"], viewport: desktop } },
    { name: "chromium-390", testIgnore: /content\.spec\.ts/, use: { ...devices["Desktop Chrome"], viewport: phone, isMobile: true, hasTouch: true } },
    { name: "webkit-1440", testIgnore: /content\.spec\.ts/, use: { ...devices["Desktop Safari"], viewport: desktop } },
    { name: "webkit-390", testIgnore: /content\.spec\.ts/, use: { ...devices["iPhone 13"] } },
    { name: "firefox-1440", testIgnore: /content\.spec\.ts/, use: { ...devices["Desktop Firefox"], viewport: desktop } },
    { name: "firefox-390", testIgnore: /content\.spec\.ts/, use: { ...devices["Desktop Firefox"], viewport: phone } },
  ],
  webServer: {
    command: `npx next start -p ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: false,
    timeout: 60_000,
  },
});
