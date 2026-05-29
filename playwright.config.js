// @ts-check
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  // Folder where our tests live
  testDir: './playwright-tests/tests',

  // Run tests in parallel
  fullyParallel: false,

  // Stop after first failure during CI
  forbidOnly: !!process.env.CI,

  // No retries for now
  retries: 0,

  // One worker at a time (easier for beginners)
  workers: 1,

  // HTML report saved to reports folder
  reporter: [
    ['html', { outputFolder: 'reports/playwright-report', open: 'never' }],
    ['list']
  ],

  use: {
    // Our mock API base URL
    baseURL: 'http://localhost:3000',

    // Take screenshot when test fails
    screenshot: 'only-on-failure',

    // Record trace on first retry
    trace: 'on-first-retry',

    // Slow down actions so you can see what is happening
    launchOptions: {
      slowMo: 500
    }
  },

  // Test in Chrome only for now
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});