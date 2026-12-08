import { defineConfig, devices } from "@playwright/test";

const preview = process.env.PREVIEW_URL;
const baseURL = preview || "http://127.0.0.1:3100";

export default defineConfig({
  testDir: "./tests/browser",
  use: {
    baseURL,
    reducedMotion: "reduce",
    serviceWorkers: "block",
    storageState: process.env.PLAYWRIGHT_STORAGE_STATE,
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"], defaultBrowserType: "chromium" } },
  ],
  webServer: preview ? undefined : {
    command: "npm start -- --hostname 127.0.0.1 --port 3100",
    url: baseURL,
    reuseExistingServer: false,
  },
});
