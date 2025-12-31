// HARD ASSERIONS VS SOFT ASSERIONS

import {test, expect} from "@playwright/test"

test("Hard assertions vs soft assertions", async({page}) => {
    await page.goto("https://demowebshop.tricentis.com/");

    // Hard assertions - if any assertion got failed - other assertions will be terminated
    /*
    await expect(page).toHaveTitle('Demo Web ShopXXXXXXXXX');
    await expect(page).toHaveURL("https://demowebshop.tricentis.com/");

    const logo = page.locator("img[alt='Tricentis Demo Web Shop']");
    await expect(logo).toBeVisible();   
    */



    // Soft assertions - if any assertion got failed - other assertions will be executed
    // To make soft assertion - just add '.soft' to the desired 'expect'
    await expect.soft(page).toHaveTitle('Demo Web ShopXXXXXXXXX');
    await expect.soft(page).toHaveURL("https://demowebshop.tricentis.com/");

    const logo = page.locator("img[alt='Tricentis Demo Web Shop']");
    await expect.soft(logo).toBeVisible();





    await page.waitForTimeout(5000);
    
});

// execute command:
// npx playwright test day-33-hardVsSoftAssertions.spec.ts --headed


