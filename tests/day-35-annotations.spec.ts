// ANNOTATIONS

// Annotations' types in PW:
// - only
// - skip
// - fail 
// - fixme
// - slow

// Annotations can be applied on the test level and on the group level 
// but there is no sense to use annotations with groups (only desired groups executed - other already skipped)


import { test, expect } from '@playwright/test';

// only
test("Test-1", async ({page}) => {
    await page.goto("https://www.google.com/");
    await expect(page).toHaveTitle("Google");
    console.log("*** Test-1 ***");
});

// skip
test.skip("Test-2", async ({page}) => {
    await page.goto("https://www.google.com/");
    await expect(page).toHaveTitle("Google");
    console.log("*** Test-2 ***");
});

// Skip the test based on  conditions
test("Test-3", async ({page, browserName}) => {
    test.skip(browserName==="chromium", 'this test skipped if browser is Chromium');
    await page.goto("https://www.google.com/");
    await expect(page).toHaveTitle("Google");
    console.log("*** Test-3 ***");
});

// fail
test.fail("Test-4", async ({page}) => {
    await page.goto("https://www.google.com/");
    await expect(page).toHaveTitle("Google");
    console.log("*** Test-4 ***");
});

// fixme - skipping the tests if the test partion completed only
test.fixme("Test-5", async ({page}) => {
    await page.goto("https://www.google.com/");
    // no assertion yet
    console.log("*** Test-5 ***");
});


// slow - make the triple (x3) slow
test("Test-6", async ({page}) => {
    test.slow(); // tripple the default timeout (default 30s, after tripple -> 90s)
    await page.goto("https://www.google.com/");
    await expect(page).toHaveTitle("Google");
    console.log("*** Test-6 ***");
});

