import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",   // folder for your tests

  timeout: 60000,

  use: {
    baseURL: "http://localhost:5173", // Vite default (adjust if needed)
    headless: true,
  },

  reporter: "html", // generates test report

  projects: [
    {
      name: "chromium",
      use: { browserName: "chromium" },
    },
    {
      name: "firefox",
      use: { browserName: "firefox" },
    },
    {
      name: "webkit",
      use: { browserName: "webkit" },
    },
  ],
});