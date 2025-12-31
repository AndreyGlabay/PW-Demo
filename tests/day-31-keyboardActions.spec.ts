// KEYBOARD ACTIONS
//
// Keyboard methids:
// - insertTExt
// - down
// - up
// - press (identical to 'down' + 'up')
// - type (identical to 'insertTExt')
//
// Syntax:
// await page.keybord.('key')

import {test, expect} from "@playwright/test"

test("Keybord actions ", async({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    const input1 = page.locator('#input1')

    // 1. Focus on input-1 element
    await input1.focus(); // alternativelly:   await input1.click(); 

    // 2 . provide th text in input-1
    await page.keyboard.insertText("Welcome");

    // 3. select the text from Ctrl+A 
    await page.keyboard.down('Control');
    await page.keyboard.press('A'); // for alphabet keys use 'press' instead of 'down'
    await page.keyboard.up('Control');

    // 4. copy the text Ctrl+C
    await page.keyboard.down('Control');
    await page.keyboard.press('C'); 
    await page.keyboard.up('Control');

    // 5. focus on 2nd input-2 -> tab x 2 times
    await page.keyboard.press('Tab'); // can use 'down', but then need to use 'up', but 'press' = 'down' + 'up'
    await page.keyboard.press('Tab');

    // 6. past the text to input-2 -> Ctrl+v
    await page.keyboard.down('Control');
    await page.keyboard.press('V');
    await page.keyboard.up('Control');     

    // 7. focus on 3-rd input-3 -> tab x 2 times
    await page.keyboard.press('Tab'); 
    await page.keyboard.press('Tab');

    // 8. past the text to input-3 -> Ctrl+v
    await page.keyboard.down('Control');
    await page.keyboard.press('V');
    await page.keyboard.up('Control');   

    await page.waitForTimeout(5000);

});


test.only("Keybord actions - simple way", async({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    const input1 = page.locator('#input1')

    // 1. Focus on input-1 element
    await input1.focus(); // alternativelly:   await input1.click(); 

    // 2 . provide th text in input-1
    await page.keyboard.insertText("Welcome");

    // 3. select the text from Ctrl+A 
    await page.keyboard.press('Control+A'); // combine in one action down(Ctrl) + press(A) + up(Ctrl)
    
    // 4. copy the text Ctrl+C
    await page.keyboard.press('Control+C');

    // 5. focus on 2nd input-2 -> tab x 2 times
    await page.keyboard.press('Tab'); // can use 'down', but then need to use 'up', but 'press' = 'down' + 'up'
    await page.keyboard.press('Tab');

    // 6. past the text to input-2 -> Ctrl+v
    await page.keyboard.press('Control+V');   

    // 7. focus on 3-rd input-3 -> tab x 2 times
    await page.keyboard.press('Tab'); 
    await page.keyboard.press('Tab');

    // 8. past the text to input-3 -> Ctrl+v
    await page.keyboard.press('Control+V');
     

    await page.waitForTimeout(5000);

});