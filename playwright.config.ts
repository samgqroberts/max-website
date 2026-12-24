import { defineConfig, devices } from '@playwright/test';

// Not 4321, so tests can run while the dev server is up.
const port = 4322;
const host = '127.0.0.1';

export default defineConfig({
  testDir: 'tests',
  testMatch: /.*\.(spec|test)\.ts/,
  forbidOnly: !!process.env.CI,
  reporter: 'list',
  use: { baseURL: `http://${host}:${port}` },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    // Config checks don't touch the browser, so run them once.
    { name: 'mobile', use: { ...devices['Pixel 7'] }, testMatch: /.*\.spec\.ts/ },
  ],
  webServer: {
    command: `npm run build && npx astro preview --ignore-lock --host ${host} --port ${port}`,
    url: `http://${host}:${port}`,
    // Always build and serve fresh so tests never run against a stale build.
    reuseExistingServer: false,
  },
});
