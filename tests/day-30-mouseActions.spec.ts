// MOUSE ACTIONS

import {test, expect} from "@playwright/test"

test("Mouse hover", async({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/");

    const pointMe = page.locator('.dropbtn');
    await pointMe.hover();

    const laptops = page.locator('.dropdown-content a:nth-child(2)');
    laptops.hover();

    await page.waitForTimeout(5000);
});

test("Mouse right click", async({page}) => {
    await page.goto("https://swisnl.github.io/jQuery-contextMenu/demo.html");

    const button = page.locator('span.context-menu-one');
    await button.click({button: 'right'}); // will perform right click action

    

    await page.waitForTimeout(5000);
});

test("Mouse double click", async({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/");

    const btnCopy = page.locator("button[ondblclick='myFunction1()']");
    await btnCopy.dblclick(); // will perform double click action

    const field2 = page.locator("#field2");
    expect(field2).toHaveValue("Hello World!");  

    await page.waitForTimeout(5000);
});


test.only("Mouse drag and drop", async({page}) => {
    await page.goto("http://www.dhtmlgoodies.com/scripts/drag-drop-custom/demo-drag-drop-3.html#google_vignette");

    const rome = page.locator("#box6");
    const italy = page.locator("#box106");

    // Approach-1 - indirect approach
    await rome.hover(); // hover item
    page.mouse.down(); // left mouse click (left btn down) and hold
    await italy.hover(); // drag&drop item to destination -> hover on destination 
    page.mouse.up(); // release left mouse btn (left btn up)

    // Approach-2 - direct approach
    const washington = page.locator('#box3'); // source element
    const usa = page.locator('#box103'); // target element
    await washington.dragTo(usa); // perform drag&drop action



    await page.waitForTimeout(5000);
});