// BROWSER SETTINGS

import {test, expect, chromium} from "@playwright/test"

// Browser -> Context -> Page

test("Browser Settings", async() => {

    const browser = await chromium.launch({headless:false}); // {headless:false} runs in --headed modeled

    const context = await browser.newContext(
        {
            viewport:{width:800, height:500}, // size of the browser window
            locale:'en-US', // language of browser
            // proxy:{server:'http://myproxy.com:3245'}, // proxy-server
            ignoreHTTPSErrors:true // ignoring HTTP errurs such as expired SSL certificate;
        }
    );

    const page = await context.newPage();

    // await page.goto("https://www.google.com/");

    await page.goto("https://expired.badssl.com/");
    console.log("Page title: ", await page.title());

    await page.waitForTimeout(7000);

});

