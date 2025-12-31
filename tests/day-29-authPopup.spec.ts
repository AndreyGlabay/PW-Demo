// AUTHENTICATED POPUPS
//

import{test, expect, Page} from "@playwright/test";

test("Handle auth popups", async({browser}) => {

    // add creds to newContext() for Approach-2 (see below)
    const context = await browser.newContext({httpCredentials:{username:'admin', password:'admin'}}); 
    const page = await context.newPage();

    // Approach-1 - directly pass login along with a URL
    // Syntax for https://the-internet.herokuapp.com/basic_auth/  :
    // 'http' instead of 'https'  and befor domane use 'username:password@<domane>
    // htts://username:password@the-internet.herokuapp.com/basic_auth/
    
    /*
    await page.goto('http://admin:admin@the-internet.herokuapp.com/basic_auth/');
    await page.waitForLoadState(); // wait for page loaded completely
    await expect(page.locator('text=Congratulations')).toBeVisible();  
    await page.waitForTimeout(2000);
    */



    // Approach-2 - pass the login along with a browser context
    // proceed to L8 - add creds tp newContext() 
    
    await page.goto('http://admin:admin@the-internet.herokuapp.com/basic_auth/');
    await page.waitForLoadState(); // wait for page loaded completely
    await expect(page.locator('text=Congratulations')).toBeVisible();  
    await page.waitForTimeout(2000);


});