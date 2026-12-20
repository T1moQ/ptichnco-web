import { defineConfig } from "@playwright/test";

const externalBaseURL = process.env.E2E_BASE_URL;
const baseURL = externalBaseURL || "http://127.0.0.1:3100";
const siteEnvironment = process.env.E2E_SITE_ENV || "preview";

if (!["preview", "production"].includes(siteEnvironment)) {
  throw new Error("E2E_SITE_ENV must be preview or production");
}

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: 2,
  timeout: 60_000,
  expect: { timeout: 10_000 },
  outputDir: "test-results",
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL,
    locale: "ru-RU",
    reducedMotion: "reduce",
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
  },
  projects: (["chromium", "firefox", "webkit"] as const).flatMap((browserName) => [
    {
      name: `${browserName}-desktop`,
      use: { browserName, viewport: { width: 1440, height: 900 } },
    },
    {
      name: `${browserName}-mobile`,
      // SEO is viewport-independent; responsive.spec checks all widths on each engine.
      testIgnore: ["**/seo.spec.ts", "**/responsive.spec.ts"],
      use: {
        browserName,
        viewport: { width: 390, height: 844 },
        hasTouch: true,
        // Firefox supports a narrow viewport, but not isMobile emulation.
        isMobile: browserName !== "firefox",
      },
    },
  ]),
  webServer: externalBaseURL ? undefined : {
    command: "npm run build && npm run start -- --hostname 127.0.0.1 --port 3100",
    url: baseURL,
    reuseExistingServer: false,
    timeout: 300_000,
    env: {
      NODE_ENV: "production",
      SITE_ENV: siteEnvironment,
      // lib/seo.ts gives VERCEL_ENV priority. Keep both aligned for local builds.
      VERCEL_ENV: siteEnvironment,
      BOOKING_WIDGET_EXPERIMENT: "false",
    },
  },
});
