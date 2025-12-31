// DOWNLOAD FILES 

import {test, expect} from "@playwright/test";
import fs from "fs"; // The node:fs module enable interacting with the file system in a way modeled on standard POSIX func
                     //    fs basically given by TS or JS

test("Download text file", async({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/p/download-files_25.html");

    await page.locator('#inputText').fill("Welcome"); // Filling text into inputbox
    await page.locator('#generateTxt').click(); // Clicking on 'Generate and Download text file' button

    // Start waiting for download before clicking
    const [download] = await Promise.all([
            page.waitForEvent('download'),
            page.locator('#txtDownloadLink').click()
        ]);
    
    // Save the file to custom path
    const downloadPath = 'downloads/testfile.txt'
    await download.saveAs(downloadPath);

    // Check if file exists in the pass
    // To verify that file has been downloaded to specified location (folder 'download') 
    //   we need to import special package (module) 'fs' (file system) - see L4
    const fileExists = fs.existsSync(downloadPath); // returns 'true' id file exists, 'not' if doesn't
    expect(fileExists).toBeTruthy(); 
    // before run the test don't forget to remove the desired file from 'download' from previous execution

    // Cleanup the folder 'downloads' automatically
    if(fileExists)
    {
        fs.unlinkSync(downloadPath);
    }


    await page.waitForTimeout(2000);

});


test.only("Download pdf file", async({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/p/download-files_25.html");

    await page.locator('#inputText').fill("Welcome"); // Filling text into inputbox
    await page.locator('#generatePdf').click(); // Clicking on 'Generate and Download pdf file' button

    // Start waiting for download before clicking
    const [download] = await Promise.all([
            page.waitForEvent('download'),
            page.locator('#pdfDownloadLink').click()
        ]);
    
    // Save the file to custom path
    const downloadPath = 'downloads/testfile.pdf'
    await download.saveAs(downloadPath);

    // Check if file exists in the pass
    // To verify that file has been downloaded to specified location (folder 'download') 
    //   we need to import special package (module) 'fs' (file system) - see L4
    const fileExists = fs.existsSync(downloadPath); // returns 'true' id file exists, 'not' if doesn't
    expect(fileExists).toBeTruthy(); 
    // before run the test don't forget to remove the desired file from 'download' from previous execution

    // Cleanup the folder 'downloads' automatically
    if(fileExists)
    {
        fs.unlinkSync(downloadPath);
    }


    await page.waitForTimeout(2000);

});



