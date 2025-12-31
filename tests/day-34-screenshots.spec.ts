// SCREENSHOTS

import {test, expect} from "@playwright/test"

test("Screenshots", async({page}) => {
    await page.goto("https://demowebshop.tricentis.com/");

    // capture the part of page, which exactly display on  screen
    /*
    await page.screenshot({path:"screenshots/homepage.png"});  
    */
    // 'screenshots/homepage.png' - if we will use a path like this -> 
    //   -> the next screenshots will override previous (same name) ->
    //   -> to solve this issue we can implement timestamp adding to the name of the file ->
    //   -> each file name + timestamp will be unique

    const timestamp = Date.now(); // returns a current date-time (accuraccy - milliseconds)

    // 1. Screenshot of display
    // await page.screenshot({path:"screenshots/" + timestamp + "-homepage.png"}); 

    // 2. Screenshot of full page
    // We need to add option '{fullPage: true}'
    // await page.screenshot({path:"screenshots/" + timestamp + "-homepage.png", fullPage: true}); 

    // 3. Screenshot of particular element
    // const logo = await page.locator("img[alt='Tricentis Demo Web Shop']");
    // logo.screenshot({path:"screenshots/" + timestamp + "-logo.png"});
    // OR 
    // await page.locator("img[alt='Tricentis Demo Web Shop']").screenshot({path:"screenshots/" + timestamp + "-logo.png"});

    // 4. Screenshot of specific section of the page - just need to specify locator of particular section locator
    await page.locator(".product-grid.home-page-product-grid").screenshot({path:"screenshots/" + timestamp + "-featured_products.png"});

});


test("Screenshots from config", async({page}) => {
    await page.goto("https://demowebshop.tricentis.com/");

    // 5. Screenshot right after the test
    // configure screenshoting in config, 'use{}' section
    await page.goto('https://demoblaze.com/index.html');
    await expect(page.getByRole('link', { name: 'PRODUCT STORE' })).toBeVisible();
    await page.getByRole('link', { name: 'Log in' }).click();
    await page.locator('#loginusername').fill('AndyAQA');
    await page.locator('#loginpassword').fill('User-123XXXXXXXXXXXXXXX');
    await page.getByRole('button', { name: 'Log in' }).click();
    await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();
    await expect(page.locator('#nameofuser')).toContainText('Welcome AndyAQA');
    await page.getByRole('link', { name: 'Log out' }).click();
});

test.only("Recording (video)", async({page}) => {
    await page.goto("https://demowebshop.tricentis.com/");

    // 6. Recording
    // configure video recording in config, 'use{}' section
    await page.goto('https://demoblaze.com/index.html');
    await expect(page.getByRole('link', { name: 'PRODUCT STORE' })).toBeVisible();
    await page.getByRole('link', { name: 'Log in' }).click();
    await page.locator('#loginusername').fill('AndyAQA');
    await page.locator('#loginpassword').fill('User-123');
    await page.getByRole('button', { name: 'Log in' }).click();
    await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();
    await expect(page.locator('#nameofuser')).toContainText('Welcome AndyAQA');
    await page.getByRole('link', { name: 'Log out' }).click();
});




