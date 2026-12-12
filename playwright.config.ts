import { defineConfig, devices } from '@playwright/test';
import { CONSENT_KEY, CONSENT_COPY_VERSION } from './src/lib/consent';

// gy-cjdtw: the preview server port is per-run so concurrent jobs on the shared
// [self-hosted, gt2] host never race for a FIXED :4173 (the 'localhost:4173
// already used' failure). Workflows export PW_PORT to a free ephemeral port
// before invoking Playwright; locally it defaults to 4173.
const PORT = process.env.PW_PORT || '4173';
const BASE_URL = `http://localhost:${PORT}`;

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL: BASE_URL,
    trace: 'on-first-retry',
    // gy-2vvvgl.1: every spec starts as a visitor who declined cookies, so the banner does not
    // cover what other specs measure. tests/consent.spec.ts clears this and starts fresh.
    // gm-cz1.21: key and version come from the site's own constants, so a consent-version bump
    // cannot leave every other spec staring at a re-opened banner.
    storageState: {
      cookies: [],
      origins: [{ origin: BASE_URL, localStorage: [{ name: CONSENT_KEY, value: JSON.stringify({ choice: 'denied', version: CONSENT_COPY_VERSION }) }] }],
    },
  },
  projects: [
    {
      name: 'desktop',
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 1280, height: 800 },
      },
    },
    {
      name: 'mobile',
      use: {
        ...devices['Pixel 5'],
        viewport: { width: 375, height: 812 },
      },
    },
  ],
  webServer: {
    command: `npm run preview -- --port ${PORT} --strictPort`,
    url: BASE_URL,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
