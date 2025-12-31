// COOKIES

import {test, expect, chromium} from "@playwright/test"

test("Browser Cookies", async() => {

    const browser = await chromium.launch({headless:false}); // {headless:false} runs in --headed modeled
    const context = await browser.newContext();
    const page = await context.newPage();

    // Before launching the browser we needs works with cookies
    context.addCookies(
        [
            {name:'mycookie1', value:'12345', url:'https://www.automationpractice.pl/index.php'} //, // url must be the same as page url 
            // {name:'mycookie2', value:'67890', url:'https://www.automationpractice.pl/index.php'}
        ]
    ); 

    console.log("Cookie added...");   
    
    await page.goto("https://www.automationpractice.pl/index.php");

    // (1) Get the details of cookie by name
    const allTheCookiesAdded = await context.cookies();

    // Because of the cookies is an array - we can use array's method find() to find specific cookie property
    const retrievedCookie = allTheCookiesAdded.find((i) => i.name === 'mycookie1'); 

    console.log("Printing cookie details: ", retrievedCookie);

    expect(retrievedCookie?.value).toBe('12345'); // assert cookies have specified data
    expect(retrievedCookie).toBeDefined(); // assert cookies are in the browser

    // We can grab only those cookies, which we created - other, dynamically generated at runtime we cannot grab ->
    //    -> (don't know which exactly will be created)


    // (2) Get ALL cookies created by browser
    console.log("Total numbers of cookies created: ", allTheCookiesAdded.length); // 2 // 1 -> we created, 2-1=1 -> created by browser 
    expect(allTheCookiesAdded.length).toBeGreaterThan(0);

    console.log("Printing all the cookies");

    for(const cookie of allTheCookiesAdded)
    {
        console.log(`${cookie.name}:${cookie.value}`);
    }


    // (3) Clear ALL cookies from the browser (delete specific cookie - cannot do in PW)
    await context.clearCookies();

    // verify number of cookies after clearing is 0
    // we need to capture cookies again, because the clearing has been done 
    const allCookies = await context.cookies();
    console.log("Number of cookies after clearing: ", allCookies.length);
    expect(allCookies.length).toBe(0);

    

    await page.waitForTimeout(5000);

});

