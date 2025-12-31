// DROPDOWNS
// SORTED DROPDOWN 
// Check - is a dropdown sorted or no?

// Approach:
// * from the dorpdown we ctreate ORIGINAL array - contains the same elements in the same order as is in dropdown
// * from the original array - we create sorted array 

import {test, expect, Locator} from "@playwright/test"

test("Sorted dropdown", async ({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/");
    
    // const dropdownOptions:Locator = page.locator("#animals>option"); // locate the dropdown and put into var
    const dropdownOptions:Locator = page.locator("#colors>option");   

    // console.log(await dropdownOptions.allTextContents()); // check values
    
    // (await dropdownOptions.allTextContents()).map(text=>text.trim()); // mapping dropdown (captue all elements from dropdown) and remove spaces (trim)

    const optionsText:string[] = (await dropdownOptions.allTextContents()).map(text=>text.trim()); // put map to array

    // const originalList:string[] = optionsText; // put the array to the var -> create original array
    // const sortedList:string[] = optionsText.sort(); // put the array to the var -> create original array + apply sorting 
    // sort() method is mutable in the array concept -> mutable - changes original array ->
    // -> thats why Original array and Sorted arrat will be the same for unsorted Dropdown
    // to avoid this problem we have to use special operator - tripple dot 'spread operator' -> 
    // -> Syntax:  [...variable] -> then mutable vars won't be impacted

    const originalList:string[] = [...optionsText]; // use spread operator [...] to avoid impact of re-writing original array
    const sortedList:string[] = [...optionsText].sort(); // use spread operator [...] to avoid impact of re-writing original array


    console.log("Original list: ", originalList);
    console.log("Sorted list: ", sortedList);

    expect(originalList).toEqual(sortedList);

    // await page.waitForTimeout(5000);

});