import { defineConfig } from '@playwright/test';

// Serwer strony do testów: ten sam, który uruchamia `npm start`, na porcie testów.
const port = Number(process.env.TEST_PORT || 4173);

export default defineConfig({
  testDir: 'test/e2e',
  fullyParallel: true,
  reporter: [['list']],
  use: { baseURL: `http://127.0.0.1:${port}` },
  projects: [
    { name: 'komputer-1280x800', use: { browserName: 'chromium', viewport: { width: 1280, height: 800 } } },
    {
      name: 'telefon-390x844',
      use: { browserName: 'chromium', viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true },
    },
  ],
  webServer: {
    command: 'node scripts/start.mjs',
    env: { PORT: String(port), HOST: '127.0.0.1' },
    url: `http://127.0.0.1:${port}/`,
    reuseExistingServer: !process.env.CI,
  },
});
