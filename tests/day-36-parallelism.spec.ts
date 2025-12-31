// PARALLELISM

// In config file by default 'fullyParallel: true,'

// In serial mode - only one worker assigned to run all the tests, because in serial mode tests rune in sequence
// In serial mode - in config the number of workers ALWAYS = 1 (must be at least 1 worker)
// ->   fullyParallel: false,
// ->   workers: process.env.CI ? 1 : undefined,
// If even 'workers: 3,' will be specified in cpnfig -> during serial execution 1 worker will be assigned:
// TERMINAL: Running 5 tests using 1 worker


// In parallel mode - you can assign more than 1 workers to run the test in parallel
// Parallel mode set up by default in config file:
// ->   fullyParallel: true,
// In parallel mode - in config the number of workers can be customized:
// -> workers: process.env.CI ? 1 : undefined, 
//    OR
// -> workers: 3, 
// The number of workers will not be considered
// If in config turn-off (put into commnent) number of workers -> then for 5 tests -> 5 workers will be run:
// TERMINAL: Running 5 tests using 5 workers
// Customization:
// -> if there are 5 tests and customize in config -> workers: 3, ->  Running 5 tests using 3 workers
// -> if there are 5 tests and customize in config -> workers: 6, ->  Running 5 tests using 5 workers (workers numbers not greater than test)
// We can cofigure browsers:
// - only in 1 browser run the tests in parallel mode
// - in all other browsers run the tests in serial  mode
// -> in config file: put into comment // fullyParallel: true,
// -> in config file: add 'fullyParallel: true'  to desired browser  'projects: [{name: 'chromium', ..., fullyParallel: true},
// projects: [
//  {
//    name: 'chromium',
//    use: { ...devices['Desktop Chrome'] },
//    fullyParallel: true //   <-------  add here
//  },
// -> then only desired test will be executed in parallel ('fullyParallel: true' specified in browser),
// -> and all other tests run in serial ('// fullyParallel: true' is turned OFF)
//
// Execute on specific browser (if all browsers turmed on in config, projects: [])
// -> npx playwright test tests/day-36-parallelism.spec.ts --project chromium
//
// Specify number of workers at runtime (override config settings):
// CONFIG: workers: 2,
// TERMINAL: npx playwright test tests/day-36-parallelism.spec.ts --workers 4
// OR (add '=' to '--workers=4')
// TERMINAL: npx playwright test tests/day-36-parallelism.spec.ts --workers=4
// TERMINAL: Running 5 tests using 4 workers




import {test, expect} from "@playwright/test"

// test.describe.configure({mode: 'serial'}); // set up serial mode locally

// test.describe.configure({mode: 'parallel'}); // set up parallel  mode locally

test.describe('group-1', () => {

    test("Test-1", async() => {
        console.log("...TEST-1...");
    });

    test("Test-2", async() => {
        console.log("...TEST-2...");
    });

    test("Test-3", async() => {
        console.log("...TEST-3...");
    });

    test("Test-4", async() => {
        console.log("...TEST-4...");
    });

    test("Test-5", async() => {
        console.log("...TEST-5...");
    });

});

