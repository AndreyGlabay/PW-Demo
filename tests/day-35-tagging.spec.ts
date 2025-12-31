// TAGS
// We can provide diff tags to the tests, like, 'smoke', 'sanity', etc.
// After if we need to run only 'sanity' - we use only 'sanity'

// TEST-1 - sanity
// TEST-2 - sanity, regression
// TEST-3 - regression

import { test, expect } from '@playwright/test';

// Approach-1 - @Tag in the test name
test("@regression TEST-1 - Check title of the page as soon it will be launch", async ({page}) => {
    await page.goto("https://www.google.com/");
    await expect(page).toHaveTitle("Google");
    console.log("*** Test-1 ***");
});

// Approach-2 - { type: 'tag', description: 'tag' } as a parameter
test("TEST-2 - Check navigation to Store pate", {tag: '@sanity'},  async ({page}, testInfo) => {
    await page.goto("https://www.google.com/");
    await page.locator("text='Store'").click();
    await expect(page).toHaveTitle("Google Store for Google Made Devices and Accessories");
    console.log("*** Test-2 ***");
});


test("TEST-3 - Check top recommendations", {tag: ['@sanity', '@regression']},  async ({page}) => {
    await page.goto("https://www.google.com/");
    await page.locator("text='Store'").click();
    await expect(page.locator("text='Our Top Recommendations.'")).toHaveText('Our Top Recommendations.');
    console.log("*** Test-3 ***");
});

// run those tests which specified as a 'sanity'
// npx playwright test tests/day-35-tagging.spec.ts --grep "@sanity"

// run test with 2 tags - @sanity AND @regression:
// npx playwright test tests/day-35-tagging.spec.ts --grep "(?=.*@sanity)(?=.*@regression)"

// run test with 2 tags - @sanity OR @regression:
// npx playwright test tests/day-35-tagging.spec.ts --grep "@sanity|@regression"

// run only all tests other than sanity 
// npx playwright test tests/day-35-tagging.spec.ts --grep-invert "@sanity" 

// run only sanity which is not belong to regression
// npx playwright test tests/day-35-tagging.spec.ts --grep "@sanity" --grep-invert "@regression"
