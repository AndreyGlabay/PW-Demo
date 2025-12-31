// POPUPS
//

import{test, expect, Page} from "@playwright/test";

test("Handle popups", async({browser}) => {

    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://testautomationpractice.blogspot.com/");

    // Multiple popups
    // page.waitForEvent('popup'); // combine with following statement and put into Promise.all() - array of promisses
    // await page.locator("#PopUp").click(); // combine with prioring statement and put into Promise.all() - array of promisses
    
    
    
    
    // await Promise.all([page.waitForEvent('popup'), await page.locator("#PopUp").click()]); // array of promises - can run 2 promise in parallel

    // const allPopupWindows = context.pages(); // Returns array of pages
    // console.log("Number of pages/Windows: ", allPopupWindows.length);

    // console.log(allPopupWindows[0].url()); // returns URL of main page
    // await page.waitForTimeout(1000);
    // console.log(allPopupWindows[1].url())  // returns URL of 1st popup
    // await page.waitForTimeout(1000);
    // console.log(allPopupWindows[2].url())  // returns URL of 2nd popup
    // await page.waitForTimeout(1000);

    // for(const popupWindow of allPopupWindows)
    // {
    //     const title = await popupWindow.title();
    //     if(title.includes('Playwright')) 
    //     {
    //         await popupWindow.locator('.getStarted_Sjon').click(); // click on the button inside popup
    //         await page.waitForTimeout(5000);
    //         await popupWindow.close(); // close particular popup
    //     }
    // }

    // Register the popup event(s) before clicking. If you expect two popups, include
    // two waitForEvent('popup') entries in the array.
    // Important: do NOT put 'await' on the click inside Promise.all.
    const [popup] = await Promise.all([page.waitForEvent('popup'), page.locator('#PopUp').click()]);

    // Wait a short moment for the popup to be attached and loaded, then read pages
    await popup.waitForLoadState('domcontentloaded');
    const allPopupWindows = context.pages(); // Returns array of pages (main + popups)
    console.log('Number of pages/Windows:', allPopupWindows.length);
    allPopupWindows.forEach((p, i) => console.log(`page[${i}] url:`, p?.url() ?? '<none>'));
    await page.waitForTimeout(1000);

    for(const popupWindow of allPopupWindows)
    {
        if (!popupWindow) continue;
         const title = await popupWindow.title();
         if(title.includes('Playwright')) 
         {
             await popupWindow.locator('.getStarted_Sjon').click(); // click on the button inside popup
             await page.waitForTimeout(5000);
             await popupWindow.close(); // close particular popup
         }
    }


    await page.waitForTimeout(2000);
    
    

});

