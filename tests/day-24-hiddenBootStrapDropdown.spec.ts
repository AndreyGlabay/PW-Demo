// DROPDOWNS
// Bootstreap hidden dropdown

import {test, expect, Locator} from "@playwright/test"

test("Bootstreap hidden dropdown", async({page}) => {
    
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    // Login steps 
    await page.locator('input[name="username"]').fill('Admin');
    await page.locator('input[name="password"]').fill('admin123');
    await page.locator('button[type="submit"]').click();

    // click on PIM 
    await page.getByText('PIM').click();

    // click on Job Title dropdown (locating in the form using icon ('i') (arrow-down expand btn) index 2 approach, 
    // because dropdown itself has very long CSS path)
    await page.locator('form i').nth(2).click();
    await page.waitForTimeout(3000);

    // whrn expand the dropdown - can see that options inside the dropdown are semi-transperent and -> 
    //  -> when it is in expanded mode, these options aren't displaying in DOM

    // capture all the options from dropdown
    const options:Locator = page.locator("div[role='option'] span");
    const count:number = await options.count();
    console.log("Number of options in dropdown: ", count);

    // Print all the options 
    for(let i=0; i<count; i++)
    {
        // console.log(await options.nth(i).innerText());
        console.log(await options.nth(i).textContent());
    }

    // Select/click on option
    for(let i=0; i<count; i++)
    {
        const text = await options.nth(i).innerText();
        if(text==='Automation Tester')
        {
            await options.nth(i).click();
            break;
        }
    }

    await page.waitForTimeout(5000);



});