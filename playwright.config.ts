import { defineConfig, devices } from '@playwright/test';
import * as dotenv from 'dotenv';
import * as os from 'node:os';

const env = process.env.ENV || 'qa';
dotenv.config({ path: `.env.${env}` });

export default defineConfig({
  testDir: './tests',
  globalSetup: './src/support/globalSetup.ts',
  globalTeardown: './src/support/globalTeardown.ts',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 1 : 1,

<<<<<<< HEAD
  //forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  //retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */

  workers: process.env.CI ? 1 : 3,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [
    ['list'],
    ['allure-playwright']
  ],

  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    // Make sure this is set and includes http:// or https://
    baseURL: 'https://tutorialsninja.com/demo/',
    headless: false,
    //viewport: null,
    viewport: { width: 1920, height: 1080 },
    /* Base URL to use in actions like `await page.goto('')`. */
    // baseURL: 'http://localhost:3000',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure-and-retries',
    testIdAttribute: 'data-su',
    launchOptions: {
      args: ['--start-maximized'],
    },
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    /*{
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

   /* {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },*/

    /* Test against mobile viewports. */
    /*{
      name: 'Mobile Chrome',
      use: { ...devices['Pixel 9'] },
    },*/
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    // name: 'Microsoft Edge',
    //  use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
=======
  reporter: [
    ['list'],
    [
      'allure-playwright',
      {
        resultsDir: 'allure-results',
        detail: true,
        suiteTitle: true,
        environmentInfo: {
          Environment: env.toUpperCase(),
          Base_URL: process.env.BASE_URL || 'https://tutorialsninja.com/demo/',
          OS: `${os.platform()} ${os.release()}`,
          Node_Version: process.version,
        },
      },
    ],
>>>>>>> c7175bcd37a1b92e069e5d4af2d74a68bf7effbf
  ],

  use: {
    baseURL: process.env.BASE_URL || 'https://tutorialsninja.com/demo/',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
  },

  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    // { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
  ],
});



/*import { defineConfig, devices } from '@playwright/test';
import * as dotenv from 'dotenv';
import * as os from 'node:os';

const env = process.env.ENV || 'qa';
dotenv.config({ path: `.env.${env}` });

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 1 : 1,

  reporter: [
    ['list'],
    [
      'allure-playwright',
      {
        resultsDir: 'allure-results',
        detail: true,
        suiteTitle: true,
        environmentInfo: {
          Environment: env.toUpperCase(),
          Base_URL: process.env.BASE_URL || 'https://tutorialsninja.com/demo/',
          OS: `${os.platform()} ${os.release()}`,
          Node_Version: process.version,
        },
      },
    ],
  ],

  use: {
    baseURL: process.env.BASE_URL || 'https://tutorialsninja.com/demo/',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
  },

  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    // { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
  ],
});*/