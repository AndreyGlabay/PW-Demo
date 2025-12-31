// SCROLLING
//
// Most of the time, Playwright will automatically scroll for you before doing any actions.
// Therefore you don't need to scroll explicitly.

import {test, expect} from "@playwright/test"

test("Scrolling page to Footer", async({page}) => {
    await page.goto("https://demowebshop.tricentis.com/");
    // Footer element - automatically scrolled before doing any action
    const footerText:string = await page.locator('.footer-disclaimer').innerText(); // Automatic scrolling
    console.log("Footer text captured: ", footerText);
});

test("Scrolling inside dropdown", async({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    
    await page.locator('#comboBox').click();
    const option = await page.locator('#dropdown div:nth-child(100)'); // Automatic scrolling
    console.log("Option from dropdown: ", await option.innerText());
    await option.click();
    await page.waitForTimeout(2000);
});


test.only("Scrolling inside table", async({page}) => {
    await page.goto("https://datatables.net/examples/basic_init/scroll_xy.html");
    
    const name = await page.locator('tbody tr:nth-child(10) td:nth-child(2)').innerText(); // Auto scrolling - vertical
    console.log("Last name from 10th row & 2nd column: ", name); // Kelly

    const email = await page.locator('tbody tr:nth-child(10) td:nth-child(9)').innerText(); // Auto scrolling - vertical
    console.log("Email from 10th row & 9th column: ", email); // c.kelly@datatables.net

    // await option.click();
    await page.waitForTimeout(2000);
});