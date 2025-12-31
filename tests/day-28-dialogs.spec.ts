// DIALOGS
//
// alert(), confirm(), prompt() dialogs/JSalerts

// (1) By default dialogs are auto-dismissed by PW, so you don't handle them.
// (2) Howevwer you can register a dialog handler before the actions  that triggers the dialog to either
// dialog.accept()  or  dialog.dismiss()  it.

import{test, expect} from "@playwright/test";

test("Simple dialog", async ({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    // Enable alert handle
    // catch the event and perform the actions before starting the events
    page.on('dialog', (dialog) => { // here 'dialog' is official value - don't  change!!!
        console.log("Dyalog type is: ", dialog.type()); // returns dialog type
        expect(dialog.type()).toContain('alert');
        console.log("Dyalog text is: ", dialog.message()); // returns message from dialog
        expect(dialog.message()).toContain("I am an alert box!");
        dialog.accept();
    });
    await page.locator("#alertBtn").click(); // opens dialog
    await page.waitForTimeout(5000);
});

test("Confirmation dialog", async ({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    // Enable alert handle
    // catch the event and perform the actions before starting the events
    page.on('dialog', (dialog) => { // here 'dialog' is official value - don't  change!!!
        console.log("Dyalog type is: ", dialog.type()); // returns dialog type
        expect(dialog.type()).toContain('confirm');
        console.log("Dyalog text is: ", dialog.message()); // returns message from dialog
        expect(dialog.message()).toContain("Press a button!");
        // dialog.accept(); // close dialog by accept -> OK
        dialog.dismiss(); // close dialog by dismiss -> Cancel
    });

    await page.locator("#confirmBtn").click(); // opens dialog
    
    const text:string = await page.locator("#demo").innerText();
    console.log("Output text: ", text);
    await expect(await page.locator("#demo")).toHaveText("You pressed Cancel!");
    await page.waitForTimeout(5000);
});



test.only("Prompt dialog", async ({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    // Enable alert handle
    // catch the event and perform the actions before starting the events
    page.on('dialog', (dialog) => { // here 'dialog' is official value - don't  change!!!
        console.log("Dyalog type is: ", dialog.type()); // returns dialog type
        expect(dialog.type()).toContain('prompt');
        console.log("Dyalog text is: ", dialog.message()); // returns message from dialog
        expect(dialog.message()).toContain("Please enter your name:");
        expect(dialog.defaultValue()).toContain("Harry Potter"); // check default value of the dialog



        dialog.accept("John"); // replace old value 'Harry Potter' by new value 'John'
        // dialog.dismiss(); // close dialog by dismiss -> Cancel
    });

    await page.locator("#promptBtn").click(); // opens prompt dialog
    
    const text:string = await page.locator("#demo").innerText();
    console.log("Output text: ", text);
    await expect(await page.locator("#demo")).toHaveText("Hello John! How are you today?");
    await page.waitForTimeout(5000);
});

