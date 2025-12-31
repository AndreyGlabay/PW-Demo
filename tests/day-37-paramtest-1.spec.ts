// PARAMETERIZATION

import {test, expect} from "@playwright/test"

// At the example below test verify behavior of search inputBox
// We need to pass multiple time the same test, but with different parameters (search-keywords for seach box)
// Instead of to change the values in '.fill('laptop')' -> '.fill('phone')' -> .... manually after each execution,
//   we can set up parameters before the test.

// W/O PARAMS
test("Search in web shop test w/o params", async({page}) => {
    await page.goto("https://demowebshop.tricentis.com/");
    await page.locator('#small-searchterms').fill("laptop"); // fill the text in searchbox 
    await page.locator("input[value='Search']").click(); // click on the button 
    await expect.soft(page.locator('h2 a').nth(0)).toContainText('laptop', {ignoreCase: true}); // check if result 

});


// WITH PARAMS

// 1. Need to add an array with testdata 

// testdata
const searchItems:string[] = ['laptop', 'Gift card', 'smartphone', 'monitor'];

// 2. Need to use loop statement - for pass each search item

// (1) using for-off loop
// each iteration will run with the same test name -> conflict -> make the name dynamic -> 
// -> add exact item we are seaching for into calibrisies in the test name -> ${item}
// -> test name will be unique for all iterationss (contain: the name + dynamically changes iteration elements)

/*
for(const item of searchItems)
{
    test(`Search in web shop using test data: ${item}`, async({page}) => { 
        await page.goto("https://demowebshop.tricentis.com/");
        await page.locator('#small-searchterms').fill(item); // fill the text in searchbox 
        await page.locator("input[value='Search']").click(); // click on the button 
        await expect.soft(page.locator('h2 a').nth(0)).toContainText(item, {ignoreCase: true}); // check if result 
    });
}
*/



// (2) using forEach() function
/*
searchItems.forEach((item)=>
{
    test(`Search in web shop using test data: ${item}`, async({page}) => { 
        await page.goto("https://demowebshop.tricentis.com/");
        await page.locator('#small-searchterms').fill(item); // fill the text in searchbox 
        await page.locator("input[value='Search']").click(); // click on the button 
        await expect.soft(page.locator('h2 a').nth(0)).toContainText(item, {ignoreCase: true}); // check if result 
    });
});
*/

// describe 
test.describe("Searching items (test in describe block", async() => {
    searchItems.forEach((item)=> 
    {
        test(`Search in web shop using test data: ${item}`, async({page}) => { 
            await page.goto("https://demowebshop.tricentis.com/");
            await page.locator('#small-searchterms').fill(item); // fill the text in searchbox 
            await page.locator("input[value='Search']").click(); // click on the button 
            await expect.soft(page.locator('h2 a').nth(0)).toContainText(item, {ignoreCase: true}); // check if result 
        });
    });
});







