import {test, expect} from "@playwright/test" // "@playwright/test" sub-folder in "node modules"



test("Verify page URL", async ({page}) => { 
    
    await page.goto("http://automationpractice.pl/index.php"); // method - open the page on particular URL
    
    let url:string = await page.url(); // method written the url  of the page
    console.log("URL is: ", url); // no need 'await' <- there is no backgr. task
    
    await expect(page).toHaveURL(/automationpractice/); // assertion -> verifying url contains 'automationpractice' -> true or false
    // all steps in automation run bachground tasks -> need await

})

// npx playwright test mytest2.spec.ts // run specified test file from 'tests' folder

// npx playwright test mytest2.spec.ts --project=chromium // specific test on specific browser only

// npx playwright test mytest2.spec.ts mytest2.spec.ts // execute multiple specific tests

// npx playwright test -g "Verify" // executes tests with specific title, containce specific string

// npx playwright test --ui // open UI window of playwright, but not run tests -> run test from UI with play buttons

// npx playwright test mytest2.spec.ts --debug // debug the test (execute step-by-step in browsers by clicking on 'arrow' button)





