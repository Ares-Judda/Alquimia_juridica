import { defineConfig, devices } from "@playwright/test";

const origin = "http://127.0.0.1:3100";

export default defineConfig({
  testDir: "./tests",
  testMatch: ["**/e2e/**/*.spec.ts", "**/accessibility/**/*.spec.ts"],
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  workers: 1,
  timeout: 60_000,
  expect: { timeout: 15_000 },
  reporter: [["list"], ["html", { open: "never" }]],
  use: { baseURL: origin, reducedMotion: "reduce", trace: "retain-on-failure", screenshot: "only-on-failure" },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    command: "npm run dev -- --hostname 127.0.0.1 --port 3100",
    url: origin,
    timeout: 180_000,
    reuseExistingServer: false,
    // Nunca utiliza un servidor existente ni credenciales reales.
    env: {
      CONTACT_DEV_MOCK: "true", CONTACT_SITE_ORIGIN: origin,
      RESEND_API_KEY: "", CONTACT_FROM_EMAIL: "", CONTACT_TO_EMAIL: "",
      CONTACT_TURNSTILE_SITE_KEY: "", CONTACT_TURNSTILE_SECRET_KEY: "",
      CONTACT_PRIVACY_URL: "", CONTACT_WHATSAPP_NUMBER: "",
      SEO_SITE_URL: "", SEO_ALLOW_INDEXING: "false", NEXT_TELEMETRY_DISABLED: "1",
    },
  },
});
