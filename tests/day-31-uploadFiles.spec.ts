// UPLOAD FILES 

import {test, expect} from "@playwright/test"

test("Single file upload", async({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    // rignt click on the file -> copy rel.path -> paste into setInputFiles()  -> change back-slash to fwd-slash for Win
    await page.locator('#singleFileInput').setInputFiles('uploads/Text-1.txt');
    await page.locator("button:has-text('Upload Single File')").click();

    const msg = await page.locator('#singleFileStatus').textContent();

    expect(msg).toContain('Text-1.txt');

    console.log("Upload successfull...");

    await page.waitForTimeout(5000);

});



test.only("Multiple file upload", async({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    // rignt click on the file -> copy rel.path -> paste into setInputFiles()  -> change back-slash to fwd-slash for Win
    await page.locator('#multipleFilesInput').setInputFiles(['uploads/Testfile-1.pdf', 'uploads/Testfile-2.pdf']);
    await page.locator("button:has-text('Upload Multiple Files')").click();

    const msg = await page.locator('#multipleFilesStatus').textContent();

    expect(msg).toContain('Testfile-1.pdf');
    expect(msg).toContain('Testfile-2.pdf');

    console.log("Files uploaded successfull...");

    await page.waitForTimeout(5000);

});
