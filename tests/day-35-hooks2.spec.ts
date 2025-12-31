// HOOKS USAGE

// SCENARIO:
// TEST-1
// - open app -> beforeAll()
// - login -> beforeEach()
//   - find products
// - logout -> afterEach()
//
// TEST-2
// - login -> beforeEach() 
//   - add product to create
// - logout -> afterEach()
// - close app -> afterAll()

import {test, expect, Page} from "@playwright/test"

let page: Page; // make 'page' as a global to reach it from every test and every hook

// Hook - Before ALL
test.beforeAll("Open app", async({browser}) => {
    page = await browser.newPage();
    await page.goto("https://demoblaze.com/index.html");
});

// Hook - After ALL
test.afterAll("Close app", async() => { // no need to use '{page}' <- 'page'' is global
    await page.close();
});

// Hook - Before Each
test.beforeEach("Login", async() => {
    await page.locator('#login2').click();
    await page.locator('#loginusername').fill('AndyAQA');  
    await page.locator('#loginpassword').click();
    await page.locator('#loginpassword').fill('User-123');
    await page.locator("button[onclick='logIn()']").click();
    await page.waitForTimeout(2000);
});

// Hook - After Each
test.afterEach("Logout", async() => {
    await page.locator('#logout2').click();
});




// GROUP (place TEST-1 and TEST-2 to the GROUP)
// Doesn't matter are the tests the part of the group or no - the Hooks methods will work, applicable for all groups
// If put hooks into a one group - they will work ONLY in this group 
test.describe("MyGroup", async () => {

    // Test-1 - Find number of prodacts
    test("TEST-1 - Find N of products", async () => {
        const products = page.locator('#tbodyid .hrefch');
        const count = await products.count();
        console.log("Number of products: ", count);
        await expect(products).toHaveCount(9);
    });


    // Test-2 - Add product to the cart
    test("TEST-2 - Add product to the cart", async () => {
        await page.locator("text='Samsung galaxy s6'").click();

        // Handle alert before the click
        page.once('dialog', async (dialog) => { // 'page.once()' perform parallel execution of click on btn and accept popup;
            expect(dialog.message()).toContain('Product added'); // accept popup (after click on the btn - see below);
            await dialog.accept(); // click on btn (before accept popup - see above);
        });

        await page.locator('.btn.btn-success.btn-lg').click();
    });

});





