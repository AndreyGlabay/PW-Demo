// INFINITE SCROLLING - FIND THE ITEM

import {test, expect} from "@playwright/test"

test("Infinite scrolling", async({page}) => {
    
    test.slow(); // Set timeout for a sinle test Easy way to triple the default timeout i.e. 30s (30000ms)
    
    
    await page.goto("https://www.booksbykilo.in/books?pricerange=201to500");

    // window.scrollTo(0, document.body.scrollHeight);

    let previousHeight = 0;
    let bookFound = false; // initially when we start - book not found

    while(true) // we don't know where exactly the end of the page? how many scrolls we need to apply for reaching footer?
    {
        
        const titles = await page.locator('#productsDiv h3').allTextContents();

        if(titles.includes('The Blue Eyes'))
        {
            console.log("Book found");
            bookFound = true;
            expect(titles).toBeTruthy();
            break;
        }
        
        // scroll down the page
        await page.evaluate(() => {
            window.scrollTo(0, document.body.scrollHeight);
        })
        
        
        
        // wait for new content to load
        await page.waitForTimeout(2000);
        
        // capture the current height of the page
        const currentHeight = await page.evaluate(() => { // 'evaluate()' func takes an arrow func as a parameter 'evaluate( ()=>{} )'
            // window.scrollTo(0, document.body.scrollHeight); // this arrow func will execute particular JS code for scroll down through infinite page
            return document.body.scrollHeight; // return current height of the page
        }) 
        console.log("Previous height: ", previousHeight);
        console.log("Current height: ", currentHeight);

        if(currentHeight === previousHeight)
        {
            break;
        }

        previousHeight = currentHeight;
        
    }
    
    console.log("Reach end of the page...");

    if(!bookFound)
    {
        console.log("Book not found");
    }

});

