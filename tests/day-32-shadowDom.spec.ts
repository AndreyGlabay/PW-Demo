// SHADOW DOM
// All locators in PW by default works with elements in Shadow DOM.
// The exceptions are:
// - Locating by XPath doesn't pierce shadow root.

import {test, expect} from "@playwright/test"

test("Shadow DOM #1", async({page}) => {

    await page.goto("https://books-pwakit.appspot.com/");

    await page.locator('#input').fill("Playwright automation");
    await page.keyboard.press("Enter");
    await page.waitForTimeout(5000);

    const booksFound = await page.locator('h2.title').all();
    console.log("Books found: ", booksFound.length);

    expect(booksFound.length).toBe(20);

});

test.only("Shadow DOM #2", async({page}) => {

    await page.goto("https://shop.polymer-project.org/");

    await page.locator("a[aria-label=\"Men's Outerwear Shop Now\"]").click();
    await page.waitForTimeout(5000);

    const productsFound = await page.locator('div.title').all();
    console.log("Products found: ", productsFound.length);

    expect(productsFound.length).toBe(16);

    await page.waitForTimeout(3000);

});