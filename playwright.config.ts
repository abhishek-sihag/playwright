import { defineConfig, devices } from '@playwright/test';
import path from 'path';
import dotenv from 'dotenv';

const env = process.env.ENV ?? 'dev';

dotenv.config({
  path: [
    path.resolve(__dirname, '.env.local'),   // local overrides, highest priority
    path.resolve(__dirname, `.env.${env}`),  // environment-specific
    path.resolve(__dirname, '.env'),         // shared defaults
  ],
  quiet: true,
});

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  timeout: 30 * 1000,
  expect: {
    timeout: 5000
  },
  /* Run tests in files in parallel */
  //fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 4 : 7,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  // Reporter configuration
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['json', { outputFile: 'test-results/results.json' }],
    ...(process.env.ALLURE_RESULTS
      ? [['allure-playwright', { outputFolder: 'allure-results' }] as any]
      : []),
  ],

  // Global setup and teardown
  globalSetup: './config/global-setup.ts',
  globalTeardown: './config/global-teardown.ts',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    baseURL: process.env.BASE_URL || 'https://practicesoftwaretesting.com',
    extraHTTPHeaders: {
      'Content-Type': 'application/json'
    },
    headless: true,
    ignoreHTTPSErrors: true,
    trace: 'retain-on-failure', // or 'on' / 'on-first-retry'
    screenshot: 'only-on-failure',
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'setup',
      testMatch: /.*\.setup\.ts/,
      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'ui',
      testMatch: 'tests/ui/**/*.spec.ts',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: 'https://practicesoftwaretesting.com',
        storageState: 'test-results/.auth/customer.json',
        headless: true,
        screenshot: 'only-on-failure',
        video: 'retain-on-failure'
      }
    },

    {
      name: 'ui-firefox',
      testMatch: 'tests/ui/**/*.spec.ts',
      use: {
        ...devices['Desktop Firefox'],
        baseURL: 'https://practicesoftwaretesting.com',
        storageState: 'test-results/.auth/customer.json',
        headless: true,
        screenshot: 'only-on-failure',
        video: 'retain-on-failure'
      }
    },

    {
      name: 'api',
      testDir: './tests/api',
      use: {
        // ❌ no browser settings here
      }
    },

    {
      name: 'auto-ui',
      testMatch: 'tests/auto-ui/*.spec.ts',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: 'https://testautomationpractice.blogspot.com/',
        headless: true,
        screenshot: 'only-on-failure',
        video: 'retain-on-failure'
      }
    }

    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],
  outputDir: 'test-results',

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
