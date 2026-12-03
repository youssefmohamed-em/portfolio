import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./tests", testMatch: ["projects.spec.ts", "portfolio.spec.ts"],
  use: { baseURL: "http://localhost:3200", browserName: "chromium" },
  workers: 1, reporter: "list",
  webServer: { command: "npm run start -- --port 3200", url: "http://localhost:3200", reuseExistingServer: false },
});
