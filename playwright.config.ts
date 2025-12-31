import { defineConfig, devices } from '@playwright/test';
import { junit } from 'node:test/reporters';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',

  /* To change of timeout globaly for all tests (default: 30000ms = 30s), by Andy */
  // timeout: 20000,

  /* To apply a longer wait for all expect conditions (default: 5000ms = 5s), by Andy */
  // expect: { timeout: 3000 },

  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  // retries: process.env.CI ? 2 : 0,

  // Retry locally // custom  by Andy
  // retries: 3, // 3 iterations // (c)Andy

  /* Opt out of parallel tests on CI. */
  // workers: process.env.CI ? 1 : undefined,
  workers: 3,  // to use workers locally, in the specific test only // (c) Andy

  
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  // reporter: 'html',

  // reporter: [['html', {open:'always', outputFolder:'html-myreport'}]], // (c) Andy
  // reporter: 'list', // (c) Andy
  reporter:  [['html', {open:'on-failure', outputFolder:'html-myreport'}],    // (c) Andy
              //  ['list'],                                                  // (c) Andy
              //  ['line'],                                                  // (c) Andy
              //  ['dot'],                                                   // (c) Andy
              //  ['junit', {outputFile:'junit-reports/junit-results.xml'}], // (c) Andy
              //  ['json', {outputFile:'json-reports/json-results.json'}],   // (c) Andy  
               ['allure-playwright'],                                     // (c) Andy
              //  ['./my-custom-report.ts']                                  // (c) Andy
             ],                                                           // (c) Andy

  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {

    // screenshot:"off", // default -> won't take any screenshot // custom by Andriy 
    // screenshot:"on", // everytime takes a screenshot, despite on result: both for pass or fail // (c) Andy)
    // screenshot:"on-first-failure", // use for screenshot of flaky bug // (c) Andy)
    screenshot: "only-on-failure", // most popular - screenshots of only failure tests // (c) Andy)


    // video:"off", // default -> won't record  any videos // custom by Andriy 
    // video:"on", // everytime record a video, despite on result: both for pass or fail // (c) Andy)
    // video:"on-first-retry", // record video from 2nd try = 1st retry // (c) Andy)
    video:"retain-on-failure", // most popular - tests 1,2 fail -> 2 videos-1,2, test-3 pass -> video-3 record + remove video-1,2   // (c) Andy)
    // video: "retry-with-video", //when retry the test only -> capture the video // (c) Andy)


    /* Base URL to use in actions like `await page.goto('')`. */
    // baseURL: 'http://localhost:3000',
    // baseURL: 'https://restful-booker.herokuapp.com',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on',
    // trace: "off", // tracing disabled // custom by Andy 
    // trace: "on", // tracing enabled // custom by Andy 
    // trace: "on-all-retries", // any time re-run the test - such re-runs will be traced // custom by Andy 
    // trace: "on-first-retry", // 1st time of re-run (2nd time of execution) will be traced // custom by Andy 
    // trace: "retain-on-failure", // most popular - capture only failed tests and ignore passed // custom by Andy 
    // trace: "retain-on-first-failure", // capture only 1st fail  // custom by Andy
    // trace: "retry-with-trace", // capture the trace of the re-runs

    /* testIdAttribute: 'pw-test-id' // customize data-testid */
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
      // fullyParallel: true, // (c) Andy
    },

    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },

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

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
