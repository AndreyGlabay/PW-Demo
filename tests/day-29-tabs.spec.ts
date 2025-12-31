// TABS
//

import{test, expect, chromium} from "@playwright/test";

test("Handle tabs", async() => {

    const browser = await chromium.launch(); // create browser 
    const context = await browser.newContext(); // create context

    // creating 2 pages
    
    const parentPage = await context.newPage();  // create a parent page

    await parentPage.goto("https://testautomationpractice.blogspot.com/"); // created page will use this url

    parentPage.locator("button:has-text('New Tab')").click(); // opens new tab

   
    context.waitForEvent('page'); // capture page event (triggered below) 
    // stament is before the trigger< because when the trigger happened, capture already shoud wait to catch something
    // it wait for promise -> promise can be: pending, fullfilled, rejected

    parentPage.locator("button:has-text('New Tab')").click(); // open new tab/page // trigger page event (captured abpve)


    const [childPage] = await Promise.all([context.waitForEvent('page'), parentPage.locator("button:has-text('New Tab')").click()]); // array of the promises
    // for avoid 'void' put var. name into brackets

    // Approach 1 - switch between the pages and get titles
    // Use if multiple tabs  - proceed with this apperach - use 
    // Captue the index for the pages
    // and find them using index
    const pages = context.pages();
    console.log("Number of pages created:", pages.length)
    
    
    console.log("Title of the Parent page: ", pages[0].title());
    console.log("Title of the Child page: ", pages[1].title());

    // Approach 2: alternate
    // Use if 2 tabs only - procee with this apperach (on Parent? one Child)

    console.log("Title of the Parent page: ", await parentPage.title());
    console.log("Title of the Child page: ", await childPage.title());

});

