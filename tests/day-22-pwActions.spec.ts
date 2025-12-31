// PLAYWRIGHT ACTIONS - INPUT BOX, CHECKBOX, RADIO BUTTON

import {test, expect, Locator} from "@playwright/test"
import { getMaxListeners } from "events";
import { mainModule } from "process";

// Text Input / Text Box / Input Box
test("Text Input actions", async ({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    const inputBox:Locator = page.locator('#name'); // locate element by id = name

    await expect (inputBox).toBeVisible(); // assertion - verify element visible
    await expect (inputBox).toBeEnabled(); // assertion - verify element toBeEnabled

    const maxConst:string|null = await inputBox.getAttribute('maxlength'); // returns the value of the specified attribute of the element
    expect(maxConst).toBe("15");

    // expect() can be used with elements and with values ^
    // - expect(element) -> needs await -> all assertion applied on elements - returns the promise
    // - expect(value) -> no need await -> all assertion applied on values - won't returns the promise

    await inputBox.fill("Alice Aliceson"); // type some  text in text input
    console.log("Text content of FirstName: " , await inputBox.textContent()); // verify this text in the input -> 
    // -> no output -> textContains() method cannot recapture this value

    const enterValue:string = await inputBox.inputValue();
    console.log("Input va;ue of FirstName: " , enterValue); // returns the input va;ue of the inputBox
    expect(enterValue).toBe("Alice Aliceson"); // no need await -> assercion applied on value

    await page.waitForTimeout(3000);

});


// Radio buttons

test("Radio Button actions", async ({page}) => { // annotation 'only' executes only the test specified with only

    await page.goto("https://testautomationpractice.blogspot.com/");

    const maleRadio:Locator = page.locator('#male'); // Male radio BUTTON

    await expect(maleRadio).toBeVisible();
    await expect(maleRadio).toBeEnabled();

    // maleRadio.isChecked(); // is isChecked() - not an assertion method - it just returns 'true' or 'false'
    expect(await maleRadio.isChecked()).toBe(false); // expect 'false' because by default redio button is unchecked

    await maleRadio.check(); // select radio btn

    // verifying boolean value, comparing with another boolean
    expect(await maleRadio.isChecked()).toBe(true); // expect 'true' - radio btn been selected in previous action
    
    // alternative, preferable - here we don't comparte nothing, just getting radio btn and verivying was it checked or not
    await expect(maleRadio).toBeChecked(); // actual assertion, alternative method, preferable

    await page.waitForTimeout(3000);

});


// Checkboxes

test.only("Checkboxes actions", async ({page}) => { // annotation 'only' executes only the test specified with only

    await page.goto("https://testautomationpractice.blogspot.com/");

    // 1. Select specific checkbox (Sunday) using getByLabel and assertion
    const sundayCheckbox:Locator = page.getByLabel('Sunday');
    await sundayCheckbox.check();
    await expect(sundayCheckbox).toBeChecked();


    // 2. Capture ALL checkboxes (days of the week)

    // create an array only with labels, not a checkboxes
    const days:string[] = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']; 

    // then using getLabel() method get each label -> then the rest will be checkboxes itself (separate Checkbox from label)
    // after apply condition (using the method) we will have a target array -  the same size array but with checkboxes
    // we use map structure:
    //    it will take every element in array  apply certain condition and outcome will be stored in target array 
    // original array contains only labels< target array contaings only checkboxes

    const checkboxes:Locator[] = days.map(index => page.getByLabel(index));
    expect(checkboxes.length).toBe(7);
/*

    // 3. Select all checkboxes and assert each os checked

    for(const checkbox of checkboxes)
    {
        await checkbox.check();
        await expect(checkbox).toBeChecked();
    }


    // 4. Uncheck last 3 checkboxes and assert
    for(const checkbox of checkboxes.slice(-3))
    {
        await checkbox.uncheck();
        await expect(checkbox).not.toBeChecked();   // 'not' negation operator - make opposite following method
                                                    // here verify that checkboxes unchecked (not checked)
    }


    // 5. Toggle checkboxes: if checked - uncheck, if unchecked - check. Assert state flipped.

    for(const checkbox of checkboxes)
    {
        if(await checkbox.isChecked())
        {
            // only if chekcboxes are checked
            await checkbox.uncheck();
            await expect(checkbox).not.toBeChecked();
        }
        else {
            // only if chekcboxes are unchecked
            await checkbox.check();
            await expect(checkbox).toBeChecked();
        }
        
    }


    // 6. Randomly checkbos selected - select check=boxes by index 1, 3, 6 and assert

    const indexes:number[] = [1, 3, 6] // 1, 3, 6 - representing index

    for(const i of indexes)
    {
        checkboxes[i].check();
        await expect(checkboxes[i]).toBeChecked();
    }

*/

    // 7. Select the ckeckboxes based on the value (Label)
    const weekday:string = "Friday";

    for(const label of days)
    {
        if(label.toLowerCase() ===weekday.toLowerCase())
        {
            const checkbox = page.getByLabel(label); // here just compare if condittion is matched - get the checkbox
            checkbox.check();
            await expect(checkbox).toBeChecked();
        }
    }

    
    await page.waitForTimeout(3000);

});

