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