// VISUAL TESTING

// Inside of 'tests' folder - create 'vs-testing' sub-folder 
// inside of sub-folder 'vs-testing' create this .spec.ts file

import {test, expect} from "@playwright/test";

test("test-1", async({page}) => {
    await page.goto("https://demowebshop.tricentis.com/"); // proceed to the page for make a screenshot

    // after 1st screenshot done (see Approach-1 & 2 below) - can check proper working of the script, using ->
    // -> specialy wrong page (URL) - to see Approaches can catch the failure.
    // await page.goto("https://demowebshop.tricentis.com/register/"); 

    // 1. Compare snapshot of the page - Approach-1 (recommended by PW, preferably than Approach-2)
    // take a screenshot 'screenshot()' and compare with existing screenshot "homepage.png"

    // expect(await page.screenshot()).toMatchSnapshot("homepage.png") 

    // but for 1st initial run there is no "homepage.png" yet -> test will fail
    // but inside a current 'vs-testing' sub-folder a new sub-sub-folder, with the name same as SPEC.TS-file name, been created
    // that sub-sub-folder contains a new file 'homepage-chromium-win32.png' 
    // in that file name '-chromium-win32' part is an tech and will NOT be considered during comparations
     // ---> FIRST TIME NEED TO RUN THE TEST MANUALLY AND SEPARATELY FROM OTHERS TO MAKE INIT SCREENSHOT <---



    // 2. Compare snapshot of the page - Approach-2
    // take a screenshot 'toHaveScreenshot()' and compare with existing screenshot w/o the name

    // await expect(page).toHaveScreenshot();

    // but for 1st initial run there is no file w/o name for comparation yet -> test will fail
    // but inside a current 'vs-testing' sub-folder a new sub-sub-folder, with the name same as SPEC.TS-file name, been created
    // that sub-sub-folder contains a new file '<testname>-chromium-win32.png' 
    // <testname> the name of the test specified at test("test-1", async({page}) => {});
    // in that file name '-chromium-win32' part is an tech and will NOT be considered during comparations
    // ---> FIRST TIME NEED TO RUN THE TEST MANUALLY AND SEPARATELY FROM OTHERS TO MAKE INIT SCREENSHOT <---



    // 3. Compare snapshot of the element 
    // We can take a screenshot of particular elements also (not only of whole page)
    
    const logo = page.locator("img[alt='Tricentis Demo Web Shop']");
    expect(await logo.screenshot()).toMatchSnapshot("logo.png");






});