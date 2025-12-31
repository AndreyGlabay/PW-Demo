// DROPDOWNS
// DUPLICATE DROPDOWN 

// Verify is dropdown contains duplicated options or not

import {test, expect, Locator} from "@playwright/test"

test("Dropdown with duplicated options", async ({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/");
    
    // const dropdownOptions:Locator = page.locator("#colors>option");  // having duplicates
    const dropdownOptions:Locator = page.locator("#animals>option");  // not having duplicates


    // capture all elements from the dropdown (mapping) and put map to array
    const optionsText:string[] = (await dropdownOptions.allTextContents()).map(text=>text.trim()); 

    // collection type 'Array' allows to store duplicated elements
    // collection type 'Tupple' also allows to store duplicated elements
    // collection type 'Set' NOT ALLOWS to store duplicated elements

    // Proceed with 'Set' collection
    // Logic:
    // * From the original array we starts filtering each element - add each element to the set 
    // * origianlly set is empty - so it accept 1st element
    // * then when the set receive the 2nd element -> the set compairs 2nd element with 1st element ->
    // -> if  2nd element is a unique - it will be written to the Set ->
    // -> if  2nd element duplicate of 1st element - it will be written to a new array for duplicates
    // Continue with this logic and finally we will have 2 collections: 
    // 1. Set - contains all UNIQUE values
    // 2. Array - contains all DUPLICATED values

    const myset = new Set<string>(); // Set - duplicates NOT allowed
    const duparr:string[] = []; //  Array- duplicates allowed

    for(const text  of optionsText) // take each value from the dropdown
    {
        if(myset.has(text)) // if result is 'true' -> it means elem already in the set -> it is duplicate -> add to Array
        {
            duparr.push(text); // 'push()' add elements to array
        }
        else // if result is 'false' -> it means elem NOT in the set -> it is unigue -> add to Set
        {
            myset.add(text)  // 'add()' add elements to set
        }
    }

    console.log("Dup options: ", duparr);

    if(duparr.length > 0)
    {
        console.log("Duplicated options found: ", duparr);
    }
    else
    {
        console.log("NO duplicate options found");
    }

    expect(duparr.length).toBe(0); // if size of Dup Array is 0 -> then there are no duplicates

    // await page.waitForTimeout(5000);

});

