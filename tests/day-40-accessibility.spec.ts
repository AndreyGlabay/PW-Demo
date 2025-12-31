// ACCESSIBILITY TESTING

// (1) PW can be used to test your application for many types of accessibility issues:
// Examples:
// - missing or improper ALT Text for Images
// - poor color contrast
// - missing form labels 
// - keyboard navigation issues

// Every website should follow WCAG, Web Content Accessibility Guidelines

// Install @axe-core/playwright:
// npm install  @axe-core/playwright

// https://www.npmjs.com/package/@axe-core/playwright 

import {test, expect} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("Accessibility test", async ({page}, testInfo) => {  // testInfo - also page ficture, allow to capture test results

    await page.goto("https://demowebshop.tricentis.com/");
    // await page.goto("https://www.w3.org/"); // there is no violation on this page

    // While scanning the page we can detect WCAG violation
    // 'analyze()' method will analyzed entire page + return Accessibility scanning results 
    // what 'analyze()' found -> store into var  'accessibilityScreenResult'

    // const accessibilityScreenResult = await new AxeBuilder({page}).analyze(); 

    // console.log(accessibilityScreenResult) //  will print all accessibility findings in JSON in Terminal
    // all findings will be printed in 'violations: [issue1[{}]. issue2[{}], ...]' field array with 'impact' evaluation

    /*  
     incomplete: [
        {
        id: 'region',
        impact: 'moderate',
        tags: [Array],
        description: 'Ensure all page content is contained by landmarks',
        help: 'All page content should be contained by landmarks',
        helpUrl: 'https://dequeuniversity.com/rules/axe/4.11/region?application=playwright',
        nodes: [Array]
        }
    ],
    ....
    */

    // (A) Verifying ALL violations
    // we can assert 'violations[]' field -> there sshould be no violations -> 
    // -> violations number = 0 -> 
    // -> 'violations[]' array size = 0

    // expect(accessibilityScreenResult.violations.length).toEqual(0); // assert size of array 'violations[]' = 0
    
    // Result:
    /* 
    Expected: 0
    Received: 7
    */

    // Received: 7  ->  7 places on the page don't follow accessibility testing standards



    // (B) Verifying some specific WCAG violations with categories Tags
    // Scan the page only for specific standards: 'withTags("", "")'
    // names of CATEGORIES take from playwright.dev docs -> 'Accessibility testing' section -> 
    //   -> 'Scanning for WCAG violations' subsection -> names of the tags are in the end of 2nd paragraph.
    
    // const acssbScreenResult = await new AxeBuilder({page}).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();

    // Add scanning findings result(s) + screenshots to HTML report
    // await testInfo.attach("Accessibility results: ", {
    //                                                     body: JSON.stringify(acssbScreenResult, null, 2),
    //                                                     contentType: 'application/json'
    //                                                 });


    // console.log("Number of violations: ", acssbScreenResult.violations.length)  // print violations according to the specified tags
    // expect(acssbScreenResult.violations.length).toEqual(0); // Assert that there are no tagged categories of  violations found

    // Result:
    /* 
    Expected: 0
    Received: 4
    */

    // We can capture results to a file and share to the developers
    



    // (C) Verifying some specific WCAG violations with Rules
    // We can identify violations with Rules also - similar to Tags ^

    const acssbScreenResult = await new AxeBuilder({page}).disableRules(['duplicate-id']).analyze();

    await testInfo.attach("Accessibility results: ", {
                                                        body: JSON.stringify(acssbScreenResult, null, 2),
                                                        contentType: 'application/json'
                                                    });


    console.log("Number of violations: ", acssbScreenResult.violations.length);
    expect(acssbScreenResult.violations.length).toEqual(0);

       // Result:
    /* 
    Expected: 0
    Received: 7
    */


});




