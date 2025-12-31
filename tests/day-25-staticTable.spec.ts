// TABLES 
// STATIC TABLES 

import {test, expect, Locator} from "@playwright/test"

test("Static Web Table", async({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    const table:Locator = page.locator("table[name='BookTable'] tbody"); // capture table into var

    // 1. Count number of rows in the table
    const rows:Locator = table.locator("tr"); // return all the rows including header // chaining of locators (continue with previous locator)
    await expect(rows).toHaveCount(7); // 7  - Approach-1

    const rowCount:number = await rows.count(); 
    console.log("Number rows in the table: ", rowCount);
    expect(rowCount).toBe(7); // 7  - Approach-2

    // 2. Count of headers/columns
    const columns:Locator = await rows.locator("th");
    await expect(columns).toHaveCount(4); // 4 - Approach-1

    const columnsCount:number = await columns.count();
    console.log("Number of columns/headers: ", columnsCount);
    expect(columnsCount).toBe(4); // 4 - Approach-2

    // 3. Read all data from 2nd row (index 2 means 3rd row including header)
    const secondRowCells:Locator = rows.nth(2).locator("td"); // return 2nd row <td>'s, but not the data

    const secondRowTexts:string[] = await secondRowCells.allInnerTexts();

    console.log("2nd row data: ", secondRowTexts); //  [ 'Learn Java', 'Mukesh', 'Java', '500' ]

    await expect(secondRowCells).toHaveText([ 'Learn Java', 'Mukesh', 'Java', '500' ]); //assertion

    console.log("Printing second row data.....")
    for(let text of secondRowTexts)
    {
        console.log(text);
    }

    // 4. Read all data from the table, excluding header
    console.log("Printing all Table Data.....");

    // we have locators-array -> technically we can use only for() loop with it -> needs all indexes -> code will be too complex
    // we need convert locators-array to array for use 'for-off' loop
    const allRowsData = await rows.all(); // get all row locators // all() returns array of locators

    console.log(" BookName | ", "Author | ", "Subject | ", "Price")
    for(let row of allRowsData.slice(1)) // slice(1) -> skip the header row
    {
        const cols = await row.locator('td').allInnerTexts(); // capture all <td>'s with text inside and store it to columns
        console.log(cols.join('\t')); // join('\t') convert output format from array-format to simple text delimited with tabs 

    }



    // 5. Print Book Names where author is Mukesh
     
    const mukeshBook:string[] = []; // create empty array -> all found books will be written here -> then can count the amount of books 
    console.log("Books written by Mukesh");

     for(let row of allRowsData.slice(1)) // slice(1) -> skip the header row
     {
        const cells = await row.locator('td').allInnerTexts();
        const author = cells[1];
        const book = cells[0];

        if(author === 'Mukesh')
        {
            console.log(`${author} \t ${book}`);
            mukeshBook.push(book); // add to empty mukeshBook[]
        }
     }

     expect(mukeshBook).toHaveLength(2); // Assertion



     // 6. Calculate total price of all books

     let totalPrice = 0;

     for(let row of allRowsData.slice(1)) // slice(1) -> skip the header row
     {
        const cells = await row.locator('td').allInnerTexts();
        const price = cells[3];

        totalPrice = totalPrice + parseInt(price);

     }

     console.log("Total price: ", totalPrice);
     expect(totalPrice).toBe(7100); // Assertion


});