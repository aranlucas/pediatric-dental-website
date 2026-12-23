import { defineConfig, devices } from "@playwright/test"

// One port for the main process and its workers: workers re-read this file and inherit the env.
process.env.E2E_PORT ??= String(3100 + Math.floor(Math.random() * 800))
const baseURL = `http://127.0.0.1:${process.env.E2E_PORT}`

export default defineConfig({
  testDir: "e2e",
  forbidOnly: !!process.env.CI,
  reporter: "list",
  use: { baseURL },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  // Tests run against the production build, as visitors get it.
  webServer: {
    command: `pnpm build && pnpm start --hostname 127.0.0.1 --port ${process.env.E2E_PORT}`,
    url: baseURL,
    reuseExistingServer: false,
    timeout: 180_000,
  },
})
