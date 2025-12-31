// REPORTERS

// run the tests....

import {test, expect} from "@playwright/test";

test.beforeEach("launching app", async({page}) => {
    await page.goto("https://demowebshop.tricentis.com/")
});


test('logotest', async ({ page }) => {
    await expect(page.locator("img[alt='Tricentis Demo Web Shop']")).toBeVisible();
});

test('title test', async ({ page }) => {
    expect(await page.title()).toContain("Demo Web ShopXXXXXXXXXXXXXXX");
});

test('search test', async ({ page }) => {
    await page.locator('#small-searchterms').fill("laptop");  // fill teh text in search box
    await page.locator("input[value='Search']").click();      // click on the button
    await expect.soft(page.locator('h2 a').nth(0)).toContainText("laptop", { ignoreCase: true });
});


// 1. HTML reporter
// In config file by default there are only the one reporter declared explicetly:
// reporter: 'html',
// But other 3rd-party reporters, supported by PW, we can add to config 
// We can also specify attributes for html reporter in config file:
// -> reporter: [['html', {open:'always'}]],
// there are 3 attributes available to open a report: 
//   - 'always', 
//   - 'never', 
//   - 'on-failure' (default)
// Also we can specify output folder as attribure in config file:  'outputFolder':'html-myreport'
// reporter: [['html', {open:'always', outputFolder:'html-myreport'}]],
// But html-report in the custom folder will NOT be opened (For open some - PW search in 'playwright-report' )
// Specify report at the runtime:
// npx playwright test tests/day-38-reporters.spec.ts --reporter html
// OR
// npx playwright test tests/day-38-reporters.spec.ts --reporter=html

// 2. List reporter
// List reporter - show report just in console - command line reorte (there are 3 CL reporter: list, line, dot)
// congig file -> reporter: 'list',
// Also can add list reporter along with HTML:
// reporter:  [['html', {open:'always', outputFolder:'html-myreport'}],  
//              ['list']                                                 
//            ],                       
// Add report lines to the summary after execution in TERMINAL        
//   ✘  1 [chromium] › tests\day-38-reporters.spec.ts:39:5 › title test (5.0s)
//   ✓  2 [chromium] › tests\day-38-reporters.spec.ts:35:5 › logotest (5.1s)
//   ✓  3 [chromium] › tests\day-38-reporters.spec.ts:43:5 › search test (5.6s)      
// list report is useful for BE test, e.g. test Jenkins

// 3. Line reporter
// Almos the same as 'list', but shows in TERMINAL reports after each line execution art runtime (not a summary rep.list)
// reporter:  [['html', {open:'always', outputFolder:'html-myreport'}],  
//              ['list'],
//              ['line']                                                 
//            ],  
// Example:
// [2/3] [chromium] › tests\day-38-reporters.spec.ts:52:5 › search test
//   1) [chromium] › tests\day-38-reporters.spec.ts:48:5 › title test ─────────────────────────────────
//     Error: expect(received).toContain(expected) // indexOf
//     Expected substring: "Demo Web ShopXXXXXXXXXXXXXXX"
//     Received string:    "Demo Web Shop"

// 4. Dot reporter
// Representing executions results in the following style:
// (one line) green dot (passed tests) + red 'F' (failed tests) 
//     ·F·   -> 3 tests been executed:  1st passed (green dot) - 2nd failed (red F) - 3rd passed (green dot)
// More options:
// · - Passed 
// F - Failed 
// × - Failed or timed out - and will be retried
// ± - Passed on retry (flaky)
// T - Timed out
// ° - Skipped
// Example:
// reporter:  [['html', {open:'always', outputFolder:'html-myreport'}],  
//              ['list'],
//              ['line'],
//              ['dot']                                                 
//            ], 

// 5. JUnit reports
// Example:
// reporter:  [['html', {open:'always', outputFolder:'html-myreport'}],  
//              ['list'],
//              ['line'],
//              ['dot'],
//              ['junit', {outputFile:'junit-reports/junit-results.xml'}] // need to specify foldername/filename.xml                                                 
//            ], 

// 6. JSON reports 
// Example:
// reporter:  [['html', {open:'always', outputFolder:'html-myreport'}],  
//              ['list'],
//              ['line'],
//              ['dot'],
//              ['junit', {outputFile:'junit-reports/junit-results.xml'}],   
//              ['json', {outputFile:'json-reports/json-results.json'}]                                            
//            ], 

// 7. Allure reports 
// Install 3rd party Allure report via TERMINAL:
// npm install -D allure-playwright
// add Allure report to congif:
// reporter:  [['html', {open:'always', outputFolder:'html-myreport'}],  
//              ['list'],
//              ['line'],
//              ['dot'],
//              ['junit', {outputFile:'junit-reports/junit-results.xml'}],   
//              ['json', {outputFile:'json-reports/json-results.json'}],
//              ['allure-playwright']                                            
//            ],
// After run the tests Allure generates RESULTS (not the reports) in 'allure-results' folder in JSON format only
// We need to generate Allure-reports from Allure JSON results
// Using 2 commands we can:
// - generate REPORTS from RESULTS
// - see REPORTS in UI 
// Need to install Allure CL:
// npm install -g allure-commandline
//
// Needed for Allure: 
// Install Java (JDK) and set up JAVA_HOME system var and assign it to Path system var on your options
//
// For generate Allure REPORT in TERMINAL: run -> 
// -> allure generate ./allure-results -o ./allure-report
// AFter it generated - open Allure REPORT in browser - in TERMINAL run ->
// -> allure open ./allure-report 
// Allure REPORTS opens in a new browser tab
// 
// In config file, in 'use' block - turn on screenshots and videos:
// -> screenshot: "only-on-failure",
// -> video:"retain-on-failure",
//
// In config file - enable cromium and firefox
//
// For generate Allure REPORT in TERMINAL: run (add '--clear' to command to clear previous results) -> 
// -> allure generate ./allure-results -o ./allure-report --clear 
// AFter it generated - open Allure REPORT in browser - in TERMINAL run ->
// -> allure open ./allure-report 
// Allure REPORTS opens in a new browser tab
//
// ALLURE REPORT:
// for failed tests screens and videos will be available in:
// Left pane -> Suite -> chromium and/or firefox -> select failrued test -> 
// -> right pane -> 'Execution' section -> 'test body' sub-section -> 
//     -> expand 'screenshot' -> screenshot attached
//     -> expand 'video' -> video  attached







