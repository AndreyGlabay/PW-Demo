import {test, expect, Locator} from "@playwright/test"

test("Comparing methods", async({page}) => {

    await page.goto("https://demowebshop.tricentis.com/");

    const products:Locator = page.locator('.product-title'); // capture 6 elements

    // to use 1 specific element we need to use nth() method or traditional for() loop statement, which pass every elem one by one

    /*
    // 1. innerText() vs textContent()
    console.log(await products.nth(1).innerText());   // retriving text from particular elem
    console.log(await products.nth(1).textContent()); // retriving text from particular elem

    // traditionsl for() loop -> we need to now how many times exactly repeat the loop -> need to count elements
    const count = await products.count();

    for(let i=0; i<count; i++)
    {
        // const productName:string = await products.nth(i).innerText(); // extracts plain text, eliminates whitespaces, line breakes
        // console.log(productName);

        // const productName = await products.nth(i).textContent(); // extracts text including hidden, including whitespaces, line breakes, ets
        // console.log(productName);
        // when we going to trim() the whitespaces - we additionally need to use a map

        const productName: string | null = await products.nth(i).textContent(); // extracts text including hidden, including whitespaces, line breakes, ets
        console.log(productName?.trim());
    }
    */



    /*
    // 2. allInnerText() vs allTextContent()
    console.log("******* Comparing allInnerText() and allTextContent() *******")

    // const productNames:string[] = await products.allInnerTexts();
    // console.log("Products names captured by allInnerTExt()", productNames)

    const productNames:string[] = await products.allTextContents();
    console.log("Products names captured by allTextContents()", productNames);

    const productNamesTrimmed:string[] = productNames.map(text => text.trim());
    console.log("Products namesafter trimming", productNamesTrimmed);
    */


    // 3. all() - converts Locators --> locator type of array Locator[]

    const productsLocators:Locator[] = await products.all(); // from web elems we capture locators and store to array -> return array of locators
    console.log(productsLocators);
    console.log("-----------------");
    // console.log(await productsLocators[1].innerText());

    // for-of loop
    /*
    for(let productloc of productsLocators)
    {
        console.log(await productloc.innerText());
    }
    */


    // for-in loop
    for(let i in productsLocators)
    {
        console.log(await productsLocators[i].innerText());
    }


});