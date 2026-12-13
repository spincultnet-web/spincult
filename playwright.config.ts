import { defineConfig } from "@playwright/test";
const baseURL = "http://127.0.0.1:3113";
export default defineConfig({
  testDir: "tests",
  testMatch: "**/*.spec.ts",
  workers: 1,
  webServer: { command: "npm start -- -p 3113 -H 127.0.0.1", url: baseURL },
  use: {
    baseURL,
    reducedMotion: "reduce",
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
  },
});
