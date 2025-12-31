// PLAYWRIGHT LOCATORS - BUILT-IN LOCATORS

// (1) page.getByAltText() to locate an element, usually image, by its text alternative.
// (2) page.getByText() to locate by text content (non-interactive elements).
// (3) page.getByRole() to locate by explicit and implicit accessibility attributes.
// (4) page.getByLabel() to locate a form control by associated label's text.
// (5) page.getByPlaceholder() to locate an input by placeholder.

// (6) page.getByTitle() to locate an element by its title attribute.
// (7) page.getByTestId() to locate an element based on its data-testid attribute (other attributes can be configured).

// Locators works on the DOM structure
// DOM - Document Object Model - API interface, provided by the browser itself

// All locators identify element based on DOM itself -> looking for the elements inside of DOM
// If element found -> success
// If element hasn't -> except error

// Test structure
/*
import {test, expect} from "@playwright/test"

test("Verify <test name>", async({page}) => {

});
*/

import {test, expect, Locator} from "@playwright/test"
test("Verify PW Locators", async({page}) => {

    await page.goto("https://demo.nopcommerce.com/"); // launch the page

    // (1) page.getByAltText() to locate an element, usually image, by its text alternative ('img' or 'area' tags)

    // from page fixture accessing the method for passing alt text for the picture
    // can put to var: let or const (for logo - always the same)
    // data type is Locator -> needs to import, always starts from Upper case - 'Locator'
    // await doesn't have affect here: 
    // - because it is not writtening promis -> there is another type - Locator
    // - on other hand we cannot do any action on this element (logo)
    // await we have to specify in 2 cases:
    // - if the statement dies writtening some promise
    // - if the statemnet not involve in any action - then await is not needed

    const logo:Locator = page.getByAltText("nopCommerce demo store") // Locator

    await expect(logo).toBeVisible(); // assertion -> await required -> we perform action and await on promise



    // (2) page.getByText() - find an element by the text it contains. You can match by a sub-/exact string
    // Locate by visible text 
    // Use this locator to find NON-INTERACTIVE element like div, span, p, etc.
    // For interactive e;ements like a button, a, h1-6, input etc. use rule locator
    // Text is not an atribute

    // Example pf text:
    /*
    <p>Welcome</p> -> tag <p> does't have atributes
    <div>Hello</div> -> tag <h> does't have atributes
    */

        await expect(page.getByText("Welcome to our store")).toBeVisible(); // assertion -> full string
        await expect(page.getByText("Welcome to")).toBeVisible(); // assertion -> sub-string
        await expect(page.getByText(/Welcome\s+To\s+Our\s+Store/i)).toBeVisible(); // assertion -> regex -> any Upper/Lower case
        // regex starts and end with forward slash '/' 
        //       backslash '\' + s -> \s -> representing a space
        //       'i' is repersenting case insensitive 

/*

        // (3) page.getByRole() to locate by explicit and implicit accessibility attributes.
        // Role is not an attribute of the element
        // Role locator include buttons, checkboxes, headings, links, lists, tables, 
        //       and many more, and follows W3C specifications for ARIA role.
        // Prefer for INTERACTIVE ELEMENTS like buttons, checkboxes, links, lists, heading, tables, etc.

        // implicit -> tag name and the role are the same: <button> and role 'button'
        // explicit -> tag name and the role are different: <h3> and role 'heading'

        // For fond the role - ref. to W3C ARIA roles doc 

        await page.getByRole("link", {name: "Register"}).click(); // Locate element by role + perform click action
        await expect(page.getByRole("heading", {name: "Register"})).toBeVisible(); // assertion 
        // despite Register on the next page is NON-ACTIVE we can use getByRole() also OR getByText();


        // (4) page.getByLabel() to locate a form control by associated label's text.
        //     When to use: ideal for form fields with visible labels.

        // page.getByLabel('First name:').type("John"); // 'type' is depricated -> use 'fill' instead of
        await page.getByLabel(/First name/i).fill("John"); // fill in the form field
        await page.getByLabel(/Last name/i).fill("Doe"); // fill in the form field
        await page.getByLabel(/Email/i).fill("johndoe@gmail.com"); // fill in the form field

*/

        // (5) page.getByPlaceholder() to locate an input by placeholder.
        // Best for inputs without the lable, but with placeholders

        await page.getByPlaceholder("Search store").fill('Apple MacBook Pro');

        // (6) page.getByTitle() to locate an element by its title attribute.
        // Wen to use: when your element has a meaningful title atribute.

        await page.goto("file:///C:/AQA/Udemy/Lesson-18_Locators/app.html");

        // locate element based on title and perfom certain action (does the link have the text or not)
        await expect(page.getByTitle("Home page link")).toHaveText("Home"); 
        await expect(page.getByTitle("HyperText Markup Language")).toHaveText("HTML"); 

        
        // (7) page.getByTestId() to locate an element based on its data-testid attribute (other attributes can be configured).
        //     for use this method with some elements - they must have 'testId' as an attribute.
        //     Advantage of this method - customization.
        // When to use: When text or role-based locators are unstable or not suitable.

        await expect(page.getByTestId("profile-email")).toHaveText("john.doe@example.com");
        await expect(page.getByTestId("profile-name")).toHaveText("John Doe");



});












