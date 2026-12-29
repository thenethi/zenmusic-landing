import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: { baseURL: 'http://localhost:4173' },
  projects: [
    { name: 'phone', use: { viewport: { width: 390, height: 844 }, hasTouch: true } },
    { name: 'desktop', use: { viewport: { width: 1440, height: 810 } } },
    // Playwright's Firefox and WebKit may lack the video codec, so film is only tested in Chromium.
    ...(process.env.ALL_BROWSERS
      ? (['firefox', 'webkit'] as const).map((browserName) => ({
          name: browserName,
          grepInvert: /film waits/,
          use: { browserName, viewport: { width: 1440, height: 810 } },
        }))
      : []),
  ],
  webServer: { command: 'npm run preview -- --port 4173 --strictPort', port: 4173, reuseExistingServer: !process.env.CI },
});
