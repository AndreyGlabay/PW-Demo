// AUTO-WAITS & TIMEOUT 

import {test, expect} from "@playwright/test"

test("Auto waits and timeout", async({page}) => {

    test.setTimeout(15000); // 20s - overrides config settings

    // test.slow(); // triple (x3) timout -> default timeout = 30s -> test.slow() -> default timeout = 30s x 3 -> 90s

    await page.goto("https://demowebshop.tricentis.com/");

    // Assertions - Auto-wait works 
    // also Auto-retrying assertions (follow timeout) -> in majority of the cases have a 'locator()' or 'page' as a parameter
    // Auto-retrying assertions are Async -> needs 'await'
    await expect(page).toHaveURL("https://demowebshop.tricentis.com/", {timeout:2000}); // local timeout for assertion
    await expect(page.locator('text=Welcome to our store')).toBeVisible({timeout:3000}); // local timeout for assertion

    // Actions - Auto-wait works
    await page.locator('#small-searchterms').fill("Laptop", {force:true}); // fill in search box -> 
    // -> '{force:true}' -> it will not do actionability checks -> forcefully perform th action
    await page.locator('.button-1.search-box-button').click(); // click on the btn

    // Non-retrying assertions -> we put them into values -> no need interact with the page
    // When use Non-retrying assertions -> autowaiting mechanizm won't work
    // Non-retrying assertions are Non-async -> No need to out 'await' statement before 'expect'
    
});

