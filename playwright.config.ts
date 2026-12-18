import { defineConfig, devices } from '@playwright/test';

// --ignore-lock keeps preview in the foreground (Astro auto-backgrounds it under AI agents).
// CI sets BASE_URL to the built Docker image, so nginx config is tested too.
const baseURL = process.env.BASE_URL ?? 'http://localhost:4321';

export default defineConfig({
  testDir: 'tests',
  forbidOnly: !!process.env.CI,
  use: { baseURL },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  webServer: process.env.BASE_URL
    ? undefined
    : { command: 'pnpm astro preview --port 4321 --ignore-lock', url: baseURL, reuseExistingServer: true },
});
