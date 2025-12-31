// ASSERTIONS

import {test, expect} from "@playwright/test"

test("Assertions", async({page}) => {
    await page.goto("https://demowebshop.tricentis.com/");

    // 1. Auto-retrying assertion (automatically retries ubtil it passes or times out)
    await expect(page).toHaveURL("https://demowebshop.tricentis.com/"); // waits for correct URL
    await expect(page.locator("div[class='product-grid home-page-product-grid'] strong")).toHaveText('Featured products'); 

    // 2. Non-retrying assertions
    const title = await page.title();
    expect(title.includes('Demo Web Shop')).toBeTruthy(); // no auto-retry

    const welcomeText = await page.locator('text=Welcome to our store').textContent();
    expect(welcomeText).toContain('Welcome'); // non-retrying

    // 3. Negative matcher - applicable for both: auto-retrying and non-retrying assertions
    await expect(page.locator('text=Welcome to our store')).not.toBeVisible(); // auto-retry
    expect(welcomeText).not.toContain('Welcome'); // no auto-retry

    await page.waitForTimeout(5000);
    
});