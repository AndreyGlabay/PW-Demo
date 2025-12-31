// TABLES 
// PAGINATION TABLES 

import {test, expect, Locator} from "@playwright/test"
import { match } from "assert";

test("Pagination Web Table - Read data from all table pages", async({page}) => {

    await page.goto("https://datatables.net/examples/basic_init/zero_configuration.html");
    
    let hasMorePages = true; // var - for check if the table page exists, or all pages have been watched and we are on the last tabel 
    
    // if we don't know exact total number of pages - we start with 'while' loop
    

    
    while(hasMorePages)
    {
        // print all rows from particular page
        const rows = await page.locator("#example tbody tr").all();
        for(let row of rows) 
        {
            console.log(await row.innerText()); 
        }

        await page.waitForTimeout(2000);

        // DIFF. CSS LOCATORS
        // button[area-label='Next']
        // button[area-controls='example']:has-text(">")
        // button[area-controls='example']:nth-child(9)

        const nextButton:Locator = page.locator("button[aria-label='Next']");

        const isDisabled = await nextButton.getAttribute('class'); //dt-paging-button disabled next

        if(isDisabled?.includes('disabled'))
        {
            hasMorePages = false;
        }
        else
        {
            await nextButton.click()
        }
    }
});



test("Filter the rows and check the rows count", async({page}) => {

    await page.goto("https://datatables.net/examples/basic_init/zero_configuration.html");
    
    const dropdown:Locator = await page.locator("#dt-length-0");
    await dropdown.selectOption({label: '25'});

    // Approach 1
    const rows = await page.locator("#example tbody tr").all();
    expect(rows.length).toBe(25); //assertion -> verifying the value

    // Approach 2
    const rows2 = page.locator("#example tbody tr");
    await expect(rows2).toHaveCount(25); // checking count is equal or not

    await page.waitForTimeout(2000);

});




test.only("Searching the data from any table-page", async({page}) => {

    await page.goto("https://datatables.net/examples/basic_init/zero_configuration.html");
    
    const searchbox:Locator = await page.locator("#dt-search-0");
    
    await searchbox.fill('Paul Byrd'); // 'Paul Byrd' data present on the 4th page

    const rows = await page.locator("#example tbody tr").all(); // capture all rows

    if(rows.length>=1) // needs verify that at least 1 row with desired data exists
    {
        let matchFound = false; // var for verification - will be used later

        // after verification that row with the data wxists - starts searching logic
        for(let row of rows) // from all rows get each row
        {
            const text = row.innerText();  // from each row getting inner text 
            if((await text).includes('Paul Byrd')) // and check if the text contains desired value or not
            {
                console.log("Record found")
                matchFound = true;
                break;
            }
        }

        //expect(matchFound).toBe(true);
        expect(matchFound).toBeTruthy();
    }
    else
    {
        console.log("No rows found with search text")
    }

    await page.waitForTimeout(5000);

});


