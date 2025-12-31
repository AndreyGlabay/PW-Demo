// TRACING

import {test, expect} from "@playwright/test";

// 1. Using config
// configure trancing in config, 'use{}' section

// test("Tracing via config", async({page}) => {
//     await page.goto('https://demoblaze.com/index.html');
//     await expect(page.getByRole('link', { name: 'PRODUCT STORE' })).toBeVisible();
//     await page.getByRole('link', { name: 'Log in' }).click();
//     await page.locator('#loginusername').fill('AndyAQA');
//     await page.locator('#loginpassword').fill('User-123');
//     await page.getByRole('button', { name: 'Log in' }).click();
//     await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();
//     await expect(page.locator('#nameofuser')).toContainText('Welcome AndyAQA');
//     await page.getByRole('link', { name: 'Log out' }).click();
// });


// 2. Using terminal
// npx playwright test tests/day-34-tracing.spec.ts --headed --trace on
// npx playwright test  --headed --trace on // run all the tests and tracing them


// 3. Scripting inside the test
// configure trancing in config, 'use{}' section
test("Tracing in the test", async({page, context}) => {
    
    // This is entry point for trace
    context.tracing.start({screenshots:true, snapshots:true}); 
    
    await page.goto('https://demoblaze.com/index.html');
    await expect(page.getByRole('link', { name: 'PRODUCT STORE' })).toBeVisible();
    await page.getByRole('link', { name: 'Log in' }).click();
    await page.locator('#loginusername').fill('AndyAQA');
    await page.locator('#loginpassword').fill('User-123');
    await page.getByRole('button', { name: 'Log in' }).click();
    await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();
    await expect(page.locator('#nameofuser')).toContainText('Welcome AndyAQA');
    await page.getByRole('link', { name: 'Log out' }).click();

    // This is exit point for trace
    // Needs to specify location for saving
    // This trace file (created with this approach) will not be attached to the report ->
    // -> so, imposible to open a trace file from the report ->
    // -> unzip file doesn't help also (not readable content) -> 
    // -. need to open trance.zip file in Trace Viewer ->
    // -> needs to open Trace Viewer itself via command:
    // -> npx playwright show-trace trace.zip
    context.tracing.stop({path:"tracing/trace.zip"}); 

    // execute test (without tracing - it's already includded to the test):
    // npx playwright test tests/day-34-tracing.spec.ts --headed   

    // 3A - open trace file with command
    // open trace-viewer -> run the command:
    // npx playwright show-trace tracing/trace.zip

    // 3B - open trace file in web resource:
    // proceed to: https://trace.playwright.dev
    // drag & drop trace.zip file form OS into the page, or use explorer to open trace.zip file

});




