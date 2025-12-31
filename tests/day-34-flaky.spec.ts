// FLAKY TEST AND RETRYING PROCESS

import {test, expect} from "@playwright/test";

test("Flaky test", async({page}) => {

    
    await page.goto('https://demoblaze.com/index.html');
    await expect(page.getByRole('link', { name: 'PRODUCT STORE' })).toBeVisible();
    await page.getByRole('link', { name: 'Log in' }).click();
    await page.locator('#loginusername').fill('AndyAQA');
    await page.locator('#loginpassword').fill('User-123');
    await page.getByRole('button', { name: 'Log in' }).click();
    await page.waitForTimeout(10000); // 8s timeout for intentionally failed the test
    await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();
    await expect(page.locator('#nameofuser')).toContainText('Welcome AndyAQA');
    await page.getByRole('link', { name: 'Log out' }).click();

    // 1. Handle retries using config:
    // -> comment standard config line:
    // -> // retries: process.env.CI ? 2 : 0,
    // -> add custom config line:
    // -> retries: 3, 
    // run the test as usual and simulate flakiness at the runtime: 
    // -> for initial run and 1-2 next reruns -> when 10s waitForTime out - proceed to diff pages, e.g. logout, to brake the flow
    // -> for 3rd rerun do not do nothing to make it pass 
    // -> then you have: init test = FAIL + test-1 = FAIL + test-2 = FAIL + test-3 = PASS -> FLAKY 


    // 2. Handle retries using terminal:
    // -> comment standard config line: // retries: process.env.CI ? 2 : 0,
    // -> comment standard custom line: // retries: 3, 
    // -> go to Terminal -> run the command:
    // -> npx playwright test tests/day-34-flaky.spec.ts --retries=3 --headed
    // and simulate flakiness at the runtime: : 
    // -> for initial run and 1-2 next reruns -> when 10s waitForTime out - proceed to diff pages, e.g. logout, to brake the flow
    // -> for 3rd rerun do not do nothing to make it pass 
    // -> then you have: init test = FAIL + test-1 = FAIL + test-2 = FAIL + test-3 = PASS -> FLAKY 

});