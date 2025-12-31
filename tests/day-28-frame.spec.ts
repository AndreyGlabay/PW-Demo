// FRAMES
// iframe

// An iframe (short for "inline frame") is an HTML element that allows you to embed another HTML doc within the current doc. 
// Iframes are commonly used to embed external content such as videos, maps, or other web pages into a web page without affecting parent doc. 

import{test, expect} from "@playwright/test";

test("Frames demo", async ({page}) => {
    await page.goto('https://ui.vision/demo/webtest/frames/');

    // total number of frames presetn on the page
    const frames = page.frames(); // array of the all frames attached to the web page
    console.log("Number of frames: ", frames.length);

    /*
    // Approach-1 - using page.frame()
    const frame = page.frame({url:"https://ui.vision/demo/webtest/frames/frame_1.html"}); 
    // if frame exists -> return frame
    // if it doesn't -> test NOT fail -> just return Null
    if(frame) // only if the frame is not null
    {
        await frame.locator("[name='mytext1']").fill("Hello"); // Approach-1
        // await frame.fill("[name='mytext1']", "Hello"); // Approach-1
    }
    else
    {
        console.log("Frame is not awailable");
    }

    await page.waitForTimeout(5000);
    */

    // Approach-2 - Using frame locator 
    const inputBox = page.frameLocator("[src='frame_1.html']").locator("[name='mytext1']");
    inputBox.fill("John");

    await page.waitForTimeout(5000);

});





test.only("Inner Frames", async ({page}) => {
    await page.goto('https://ui.vision/demo/webtest/frames/');

    const frame3 = page.frame({url: 'https://ui.vision/demo/webtest/frames/frame_3.html'});

    if(frame3)
    {
        await frame3.locator("[name='mytext3']").fill("Welcome");
            const childFrames = frame3.childFrames();
                console.log("Child frames inside the Frame 3: ", childFrames.length)
                const radio = childFrames[0].getByLabel("I am a human");
                    await radio.check(); // select radio button
                    await expect(radio).toBeChecked(); // assertion
    }
    else
    {
        console.log("Frame 3 is not found...");
    }

    await page.waitForTimeout(5000);

});