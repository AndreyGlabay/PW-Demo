// XPATH allTextContents

import {test, expect, Locator} from "@playwright/test"

test("XPath Axes demo", async ({page}) => {

    await page.goto("https://www.w3schools.com/html/html_tables.asp");

    // 1. self axis - select <td> element that contains "Germany"

    const germanyCell:Locator = page.locator("//td[text()='Germany']/self::td");
    await expect(germanyCell).toHaveText("Germany");


    // 2. parent axis - get parent <tr> of the "Germany" cell
    const parentRow:Locator = page.locator("//td[text()='Germany']/parent::tr");
    // await expect(parentRow).toContainText("Maria Anders");
    await expect(parentRow).toContainText("Alfreds Futterkiste Maria Anders Germany");

    console.log(await parentRow.textContent());



    // 3. child axis - get all <td> children of the second <tr> in the tables
    const secondRowCells:Locator = page.locator("//table[@id='customers']//tr[2]/child::td"); // returns multiple elements (<td>)
    await expect(secondRowCells).toHaveCount(3);


    // 4. ancestor axis - get ancestor <table> of the "Germany" cell
    const table:Locator = page.locator("//td[text()='Germany']/ancestor::table");
    await expect(table).toHaveAttribute('id', 'customers');

    // 5. descendant axis - get all <td> elements under the table
    const allTds:Locator = page.locator("//table[@id='customers']/descendant::td");
    await expect(allTds).toHaveCount(18);

    // 6. following axis - get the <td> that comes after "Germany" in document order
    const followingCell:Locator = page.locator("//td[normalize-space()='Germany']/following::td[1]");
    await expect(followingCell).toHaveText("Centro comercial Moctezuma");   
    
    // 7. following-siblings axis - get the <td>'s to the right of "Germany"
    const rightSiblings:Locator = page.locator("//td[normalize-space()='Germany']/following-sibling::td");
    await expect(rightSiblings).toHaveCount(0); // '0' - because there are no siblings for Germany

    const rightSiblingsNew:Locator = page.locator("//td[normalize-space()='Maria Anders']/following-sibling::td");
    await expect(rightSiblingsNew).toHaveCount(1);

    // 8. preceding axis - get the <td> just before "Germany"
    const precefingCell:Locator = page.locator("//td[text()='Germany']/preceding::td[1]");
    await expect(precefingCell).toHaveText("Maria Anders");

    // 8. preceding-sibling axis - get the <td>s to the left of "Germany"
    const leftSibling:Locator = page.locator("//td[text()='Germany']/preceding-sibling::td");
    await expect(leftSibling).toHaveCount(2);

    await expect(leftSibling.nth(0)).toHaveText("Alfreds Futterkiste");
    await expect(leftSibling.nth(1)).toHaveText("Maria Anders");


});
