// BROWSER CONTEXT
//

import{test, expect, Page, chromium, firefox, webkit} from "@playwright/test";

// Browser ---> Context ---> Pages

// Context --> we can create multiple cotexts for multiple users/apps for the same browser
//           provide a way to operate multiple independent browser sessions

// Page -> can be Tab / Window / Popup

test("Browser context demo", async () => { // use OR ({browser}) => {} in arrow func, OR statement below
    
    const browser = await chromium.launch(); // user OR this statement, OR ({browser}) => {} in arrow func
    const context = await browser.newContext(); // if you provide ({contxt}) in arrow func - can avoid this statement
    
    const page1 = await context.newPage();  // if you provide ({page}) in arrow func - can avoid this statement
    const page2 = await context.newPage();
    console.log("Number of pages created: ", context.pages().length);

    await page1.goto("https://playwright.dev");
    await expect(page1).toHaveTitle("Fast and reliable end-to-end testing for modern web apps | Playwright");

    await page2.goto("https://www.selenium.dev");
    await expect(page2).toHaveTitle("Selenium");

    await page1.waitForTimeout(5000);
    await page2.waitForTimeout(5000);







    // await page.goto("https://testautomationpractice.blogspot.com/")

});