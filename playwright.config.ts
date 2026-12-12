import { defineConfig, devices } from "@playwright/test";

const TEST_PORT = 3100;
const BASE_URL = `http://127.0.0.1:${TEST_PORT}`;
const IS_CI = Boolean(process.env.CI);

// Select only Chromium-based projects in CI to match installed browsers; run all locally.
const projects = IS_CI
  ? [
      {
        name: "chromium",
        use: { ...devices["Desktop Chrome"] },
      },
      {
        name: "Pixel 7",
        use: { ...devices["Pixel 7"] },
      },
    ]
  : [
      {
        name: "chromium",
        use: { ...devices["Desktop Chrome"] },
      },
      {
        name: "firefox",
        use: { ...devices["Desktop Firefox"] },
      },
      {
        name: "webkit",
        use: { ...devices["Desktop Safari"] },
      },
      {
        name: "Pixel 7",
        use: { ...devices["Pixel 7"] },
      },
      {
        name: "iPhone 14",
        use: { ...devices["iPhone 14"] },
      },
    ];

// Run Playwright suites against a production server on an isolated port.
export default defineConfig({
  testDir: "./tests",
  testMatch: [
    "e2e/**/*.spec.ts",
    "mobile/**/*.spec.ts",
    "a11y/**/*.spec.ts",
    "seo/**/*.spec.ts",
    "security/**/*.spec.ts",
  ],
  fullyParallel: true,
  forbidOnly: IS_CI,
  retries: IS_CI ? 1 : 0,
  reporter: IS_CI
    ? [["github"], ["html", { open: "never" }]]
    : [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: BASE_URL,
    trace: "on-first-retry",
    screenshot: "only-on-failure",
  },
  webServer: {
    // Reuse the production build already created by CI instead of building twice.
    command: IS_CI
      ? `npx next start -p ${TEST_PORT}`
      : `npm run build && npx next start -p ${TEST_PORT}`,
    url: BASE_URL,
    reuseExistingServer: !IS_CI,
    timeout: 120_000,
  },
  projects,
});
