// DATE PICKERS
// J-QUERRY DATE PICKERS

import {test, expect, Locator, Page} from "@playwright/test"

async function selectDate(targetYear:string, targetMonth:string, targetDate:string, page:Page, isFuture:boolean)
{
    while(true)
    {
        const currentMonth = await page.locator('.ui-datepicker-month').textContent(); // capture Month
        const currentYear = await page.locator('.ui-datepicker-year').textContent(); // capture Year

        if(currentMonth === targetMonth && currentYear === targetYear)
        {
            break; 
        }

        if(isFuture)
        {
            // Future
            await page.locator('.ui-datepicker-next').click();
        }
        else
        {
            // Past 
            await page.locator('.ui-datepicker-prev').click();
        }
    }
        
        // await page.waitForTimeout(5000); 


    // Once month-year matcj done - proceed with date
    const allDates = await page.locator('.ui-datepicker-calendar a').all();

    for(let dt of allDates)
    {
        const dateText = await dt.innerText();
        if(dateText === targetDate) 
        {
            await dt.click()
            break;
        }
    }
}

test("J-Querry date pickers", async({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    const dateInput:Locator = page.locator('#datepicker');

    await expect(dateInput).toBeVisible();

    // Approach-1 - using fill() method -> fiil in date
    // dateInput.fill("12/25/2025"); //  format -> mm/dd/yyyy
   
   
   // Approach-2 - using date picker -> pick date
    await dateInput.click();
    // select target date
    // const year = '2026';
    // const month = 'June';
    // const date = '15';

    // Approach-3 - Future & Past in the one function
    // Fututre    
    const year = '2026';
    const month = 'June';
    const date = '15';

    // Past    
    // const year = '2024';
    // const month = 'June';
    // const date = '15';


    await selectDate(year, month, date, page, true); // future -> true, past -> false

    const expectedDate = '06/15/2026';
    await expect(dateInput).toHaveValue(expectedDate);


    await page.waitForTimeout(5000);

});