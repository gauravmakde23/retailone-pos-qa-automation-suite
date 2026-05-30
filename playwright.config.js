const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './playwright-tests/tests',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: 0,
  workers: 1,

  // Increase timeout to 60 seconds per test
  timeout: 60000,

  reporter: [
    ['html', { outputFolder: 'reports/playwright-report', open: 'never' }],
    ['list']
  ],

  use: {
    baseURL: 'http://localhost:3000',
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',

    // Remove slowMo in CI — only use locally for demos
    launchOptions: {
      slowMo: process.env.CI ? 0 : 300
    }
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});