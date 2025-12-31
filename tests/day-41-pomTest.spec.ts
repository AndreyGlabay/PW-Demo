// POM TEST CASE

import {test, expect} from "@playwright/test";

// Import class accorfing to ITS NAME IN THE CODE from the relevant module Progect/folder/FILENAME 
import {LoginPage} from "../day-41-pages/LoginPage";
import {HomePage} from "../day-41-pages/HomePage";
import {CartPage} from "../day-41-pages/CartPage";

test("User can login, add the product to the cart", async({page}) => {
    await page.goto("https://demoblaze.com/index.html");


    // Login page
    const loginPage = new LoginPage(page);

    await loginPage.clickLoginLink();
    await loginPage.enterUserName("AndyAQA");
    await loginPage.enterPassword("User-123");
    await loginPage.clickOnLoginButton();
    // await loginPage.performLogin("AndyAQA", "User-123"); // all-in-1 (use the method from class, where 4 methods combined)

    // Home page
    const homePage = new HomePage(page);
    await homePage.addProductToCart("Samsung galaxy s6");
    await page.waitForTimeout(2000);
    await homePage.gotoCart();
    await page.waitForTimeout(2000);

    // Cart page
    const cartPage = new CartPage(page);
    const isProductInCart = await cartPage.checkProductInCart("Samsung galaxy s6");
    expect(isProductInCart).toBe(true);
});

