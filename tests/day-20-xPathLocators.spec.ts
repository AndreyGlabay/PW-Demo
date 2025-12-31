// XPATH

import {test, expect, Locator} from "@playwright/test"

test("XPath demo in Playwright", async ({page}) => {

    await page.goto("https://demowebshop.tricentis.com/");

    // 1. Absolute XPath
    const absolutelogo:Locator = page.locator("//html/body/div[4]/div[1]/div[1]/div[1]/a/img[1]"); // Absolute XPath locator in var
    // Despite the xpath is absoule - we need to start with double slash '//' -> then PW understand it is an XPath
    await expect(absolutelogo).toBeVisible(); // assertion

    // 2. Relative XPath
    const relativelogo:Locator = page.locator("//img[@alt='Tricentis Demo Web Shop']"); // Absolute XPath locator in var
    await expect(relativelogo).toBeVisible(); // assertion


    // 3. contains method
    // textContent() works with single web element
    const products:Locator = page.locator("//h2/a[contains(@href, 'computer')]");
    const productsCount:number = await products.count();
    console.log("N of Computer related products: ", productsCount); //4
    expect(productsCount).toBeGreaterThan(0);
    
    console.log("First compuer related product: ", await products.first().textContent());
    console.log("Last compuer related product: ", await products.last().textContent());
    console.log("Nth compuer related product: ", await products.nth(3).textContent()); // indexes start from 0

    // textContent() works with group web element
    let productTitles:string[] = await products.allTextContents(); // getting all of the matching products in to an array
    for(let pt of productTitles)
    {
        console.log(pt);
    }


    // 4. start-with()

    const buildingProducts:Locator = page.locator("//h2/a[starts-with(@href, '/build')]"); // returns multiple elements
    const count:number = await buildingProducts.count();
    expect(count).toBeGreaterThan(0);



    // 5. text()

    const reglink:Locator = page.locator("//a[text()='Register']");
    expect(reglink).toBeVisible();


    // 6. last()
    const lastitem:Locator = page.locator("//div[@class = 'column follow-us']//li[last()]");
    await expect(lastitem).toBeVisible();
    console.log("Text content of last element: ", await lastitem.textContent());


    // 7. position()
    const positionitem:Locator = page.locator("//div[@class = 'column follow-us']//li[position()=3]");
    await expect(positionitem).toBeVisible();
    console.log("Text content of position element: ", await positionitem.textContent());

});