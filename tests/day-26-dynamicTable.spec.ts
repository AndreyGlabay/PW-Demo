// TABLES 
// DYNAMIC TABLES 

import {test, expect, Locator} from "@playwright/test"

test("Dynamic Web Table", async({page}) => {

    await page.goto("https://practice.expandtesting.com/dynamic-table")

    const table:Locator = page.locator("table.table tbody");
    await expect(table).toBeVisible();

    // Step-0 - Select all rows, then find number of rows
    const rows:Locator[] = await table.locator("tr").all(); // get akk <tr> from the table, (which already located ^ - chain-locator) and store in array 
    console.log("Number of rows in the table: ", rows.length);
    expect( rows).toHaveLength(4);

    // Step-1 - For Crome process get value of CPU load
    // Read each row for check Chrome presence
    let cpuLoad = ''
    for(const row of rows)
    {
        const processName:string = await row.locator("td").nth(0).innerText(); // from the desired row extract td -> index=0 -> header -> Process name 
        if(processName === 'Chrome')
        {
            // cpuLoad = await row.locator('td:has-text("%")').innerText(); // CSS synatx;
            cpuLoad = await row.locator("td", {hasText: '%'}).innerText(); // PW synatx;
            console.log("CPU Load of Chrome", cpuLoad);
            break;
        }
    }

    // Step.2 - Compare it with value in the yellow label
    let yellowBoxText:string = await page.locator("#chrome-cpu").innerText();
    console.log("Chrome CPU load from yellow box: ", yellowBoxText);

    if(yellowBoxText.includes(cpuLoad))
    {
        console.log("CPU load from Chrome is equal.");
    } 
    else
    {
        console.log("CPU load from Chrome is NOT equal.");
    }

    expect(yellowBoxText).toContain(cpuLoad);


    await page.waitForTimeout(3000);

});