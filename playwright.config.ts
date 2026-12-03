import { defineConfig, devices } from "@playwright/test";

// Runs the built site in Chromium, Firefox and WebKit.
// Local run: pnpm test   (set PW_CHANNEL=chrome to use an installed Chrome instead of the bundled Chromium)
export default defineConfig({
  testDir: "./tests",
  timeout: 45_000,
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"]],
  use: { baseURL: "http://localhost:4175", trace: "retain-on-failure" },
  webServer: { command: "pnpm build && pnpm exec vite preview --port 4175", url: "http://localhost:4175", reuseExistingServer: true, timeout: 180_000 },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"], channel: process.env.PW_CHANNEL } },
    { name: "firefox", use: { ...devices["Desktop Firefox"] } },
    { name: "webkit", use: { ...devices["Desktop Safari"] } },
  ],
});
