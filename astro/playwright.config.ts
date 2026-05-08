import { defineConfig, devices } from '@playwright/test';

// Playwright config for the Astro static-build smoke tests.
// `webServer` runs `astro preview` against the prebuilt dist/ so tests run
// against the same artifact a deploy would serve.
export default defineConfig({
  testDir: './tests/e2e',
  timeout: 30_000,
  retries: 0,
  workers: 1,
  reporter: 'list',
  use: {
    baseURL: 'http://localhost:4321',
    trace: 'on-first-retry',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
  webServer: {
    command: 'yarn build && yarn preview --port 4321',
    url: 'http://localhost:4321',
    timeout: 120_000,
    reuseExistingServer: !process.env['CI'],
  },
});
