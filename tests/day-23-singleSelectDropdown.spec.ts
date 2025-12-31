// DROPDOWNS
// SINGLE SELECT DROPDOWN

import {test, expect, Locator} from "@playwright/test"

test("Single select dropdown", async ({page}) => {
    
    await page.goto("https://testautomationpractice.blogspot.com/");

    // 1. Select option from dropdown - 4 ways
    
    // Approach-1 - Visible text  (almist the same as Apporach-3)
    // await page.locator('#country').selectOption('France'); // Visible text

    // Approach-2 - Value attribute (if there is no such attribute - cannot use this appeoach)
    // await page.locator('#country').selectOption({value: 'uk'}); // Value attribute

    // Approach-3 - Label attribute (almist the same as Apporach-1)
    // await page.locator('#country').selectOption({label: 'India'}); // Label attribute

    // Approach-4 - Index
    // await page.locator('#country').selectOption({index: 5}); // Index - have to count using DOM from beginning from 0






    // 2. Check number of options in the dropdown (conunt)
    // await page.locator('#country') // just returnin dropdown -> need to write CSS which return multiple web elements
    // await page.locator('#country>option') // return ALL options in dropdown -> OK
    const dropdownOptions:Locator = page.locator('#country>option'); // store ALL options in dropdown in var // no need 'await' - locator itseld doesn't proveide promise
    await expect(dropdownOptions).toHaveCount(10);





    // 3. Check zn option present in dropdown 
    // const optionsText:string[] = await dropdownOptions.allTextContents(); // from dropdownOptions we capture allTextContents and store to var
    // console.log(optionsText); // output elements with some special chars, like commas, spaces, etc. (see below)
    /*
        [
        '\n        United States\n      ',
        '\n        Canada\n      ',
        '\n        United Kingdom\n      ',
        '\n        Germany\n      ',
        '\n        France\n      ',
        '\n        Australia\n      ',
        '\n        Japan\n      ',
        '\n        China\n      ',
        '\n        Brazil\n      ',
        '\n        India\n      '
        ]
    */

    // ...( continue) we need to trim spaces and other - to get only options names  ->  need apply a map:
    const optionsText:string[] = (await dropdownOptions.allTextContents()).map(text => text.trim()); 
    // this basically return an array -> on top of the array we apply the map -> 
    // -> the map from the array take each option one by one into the 'text' var ->
    // -> inside of lambda trimming the value ->
    // -> after trimming its return actual value to var 'optionsText'

    console.log(optionsText); // // print all data from dropdown in ARRAY format
    /*
        [
        'United States',
        'Canada',
        'United Kingdom',
        'Germany',
        'France',
        'Australia',
        'Japan',
        'China',
        'Brazil',
        'India'
        ]
    */
    // exactly what we need
   
    // now we need to check if some text present in the dropedown or not -> assertion
     expect(optionsText).toContain('Japan'); // Check if the array contains 'Japan'




     

    // 4. Pronting options from the dropdown 
     for(const option of optionsText) 
    {
        console.log(option); // print all data from dropdown in TEXT format
    }






    await page.waitForTimeout(5000);

});