// DROPDOWNS
// AutoSuggest dropdown

import {test, expect, Locator} from "@playwright/test"

test("AutoSuggest dropdown", async({page}) => {

    await page.goto("https://www.flipkart.com/");

    await page.locator("input[name='q']").fill("smart") // locate searchbox and provide some input, e.g. "smart"
    await page.waitForTimeout(5000);

    // there are some techniques how to handle dynamically changed dropdowns. like a search inputs,
    // -> where we have dropdowns changeing accordingly to the input (e.g. Google search) ->
    // -> what are you put to the input -> dropdown suggest options related on your input ->
    // -> and there is no ability to check these options in DOM -> they are not displaying there

    // some of these techniques sometimes working, sometimes no

    // 1. Debugger mode in SelectorHub DevTool extention 
    //    If turn on debugger and immediatelly proceed to a search, and input value -> 
    //    -> SelectorHub debugger freezes the screen for 5 seconds and DOM will keep dynamic dropdown options 

    // 2. DevTool Sources, Pause script execution - same as technique #1
    //    If turn on Pause script execution and  proceed to a search, and input value -> 
    //    -> Sources, Pause script execution freezes the screen and DOM will keep dynamic dropdown options 

    // 3. DevTool, Emulate page
    //    DevTool, Elements, DOM -> click Ctrl+Shift+P -> Command pallet opens ->
    //    -> DOM Command pallet -> run command> emulate focused
    //    -> The pallet show suggestion "Emulate a focused page" -> 
    //    -> select this option (click in the dropdown inside pallete) ->
    //    -> then the options of dynamically changed dropdowns will be displayed in the DOM ->
    //    -> write and determine desired locators in SelectHub ->
    //    -> after you finish with locators -> open Command pallet again -> Ctrl+Shift+P
    //    -> DOM Command pallet -> run command> emulate focused
    //    -> The pallet show suggestion "Do not emulate a focused page" -> 
    //    -> select this option (click in the dropdown inside pallete) ->
    //    -> then the options of dynamically changed dropdowns disappears

    // Get all the suggested options according to ^

    const options:Locator = page.locator("ul>li");

    const count = await options.count(); // find how many options is suggested
    console.log("Number of suggestion count: ", count); // we can see from the UI visually that there arte 8 options -> we expect 8 options

    // print all the suggested options in the console

    //console.log("5th option", await options.nth(5).innerText()); // capture specific option

    console.log("Printing all auto suggestions...")
    for(let i=0; i < count; i++) 
    {
        console.log(await options.nth(i).innerText());
        // console.log(await options.nth(i).textContent()); // optionslly - can use textContent()

        // <span>abc</span>  -> for capture 'abc' can use innerText() and textContent()
        // <span label=abc>name:</span>  -> for capture 'abc' can use only textContent()

        // innerText() -> capture only inner text
        // textContent() -> capture text of whole element: inner text and text in attributes
        
        // but for input boxes we need to use only - innerText()
        // textContent() doesn't work with input boxes
    }


    // select from the dynamic dropdown the option you need
    // example: you input "smart" -> multiple options appears in the dynamic dropdown -> select e.g. "smartphone"
    // but "smartphone" can appears on the different order position every time: sometimes it is 4th in the list, sometimes - 2nd, etc.
    // then we can implement one more loop to catch it in any position

    for(let i=0; i < count; i++) 
    {
        const text = await options.nth(i).innerText();
        if(text === "smartphone")
        {
            options.nth(i).click();
            break; // exit from the loop
        }
       
    }




    // after you input desired word - engine go to server for find a matching options (Ajax call mechanic) ->
    // -> it takes some times ->
    // -> in this particular case auto waiting mechanism won't work just in the end of script - await page.waitForTimeout(5000);
    // -> needs to add autowaiting AFTER fill in desired word to Search input + in the end of script  -> 
    // -> resolve the issue 
    await page.waitForTimeout(5000);
});