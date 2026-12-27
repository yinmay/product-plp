import { defineConfig } from "@playwright/test";
const baseURL = "http://127.0.0.1:3197";
export default defineConfig({
  testDir: "./e2e",
  use: { baseURL, viewport: { width: 1280, height: 720 } },
  webServer: {
    command: "npm run dev -- --hostname 127.0.0.1 --port 3197",
    url: baseURL,
    reuseExistingServer: true,
  },
  reporter: "list",
});
