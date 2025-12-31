// Playwright itself is a module
// First of all we need to import 'test' and 'expect' functions.
// 'test' function will be used for create test cases.
// 'export' function will be used for add  assertions/validations to test cases.

import {test, expect} from "@playwright/test" // "@playwright/test" sub-folder in "node modules"

// Syntax

/*

test("title", () => {
    // step-1
    // step-2
    // step-3
})

*/

// fixture - global var - e.g. browser, page, ... -> 
//      browser reproesenting browser itself,
//      page representing page in a browser.
// If we need to do whatever on the page (actions, validations, ...) -> 
//        then we need page -> then we need 'page' fixture

// If the step follows async neature -> it will written a promise (for the next step) -> 
//      -> such step must have  'await'
// If the step follows sunc nature -> it won't written a promise ->
//      -> no need 'await'


// if we going to use 'await' - then the function must be specified as async -> before arrow function

// try to put to one test one function and one assertion

test("Verify page title", async ({page}) => { // arrow fuinction takes 'page' ficture as a parameter
    // if we not specify the browser - by default it executes on 3 browsers specified in playwright.config.ts
    await page.goto("http://automationpractice.pl/index.php"); // method - open the page on particular URL
    
    let title:string = await page.title(); // method written the title of the page
    console.log("Title is: ", title); // no need 'await' <- there is no backgr. task
    
    await expect(page).toHaveTitle("My Shop"); // assertion -> verifying title -> true or false
    // all steps in automation run bachground tasks -> need await

})

// npx playwright test -> run ALL tests in 'tests' folder


// by default PW will follow handless mode execution - everything is on background, no UI
// npx playwright test --headed   ->  headed mode UI is visible (execution process in specia browsers)

// Running 9 tests using 6 workers - means 3 browsers (workers) execute 3 tests -> 3 x 3 = 9 tests

// as soon you run the test - run the command to watch last HTMP report -> npx playwright show-report



