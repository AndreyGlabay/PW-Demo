// DROPDOWNS
// MULTIPLE SELECT DROPDOWN (LIST BOX)
// all actions we can do with single select dropdown - we can also perform for a multiple select dropdown

import {test, expect, Locator} from "@playwright/test"

test("Multiple select dropdown", async ({page}) => {
    
    await page.goto("https://testautomationpractice.blogspot.com/");

    // 1. Select option from dropdown - 4 ways
    // await page.locator("#colors").selectOption(['Red', 'Blue', 'Green']); // using visible text
    // await page.locator("#colors").selectOption(['red', 'white', 'green']); // using value attribute
    // await page.locator("#colors").selectOption([{label: 'Yellow'}, {label: 'Green'}]); // using label
    // await page.locator("#colors").selectOption([{index: 0}, {index: 2}, {index: 4}]); // using indexes -> Red, Green, Red (other one)
   

    // 2. Check number of options in the dropdown (conunt)
    const dropdownOptions:Locator = page.locator('#colors>option');
    await expect(dropdownOptions).toHaveCount(7);
   


    // 3. Check zn option present in dropdown 
    const optionsText:string[] = (await dropdownOptions.allTextContents()).map(text => text.trim()); 
    console.log(optionsText); // // print all data from dropdown in ARRAY format 
    
    expect(optionsText).toContain('Blue'); // Check if the array contains 'Blue'



    // 4. Pronting options from the dropdown 
    for(const option of optionsText)
    {
        console.log(option);
    }





    await page.waitForTimeout(5000);

});