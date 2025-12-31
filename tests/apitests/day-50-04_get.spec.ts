// API TESTING - API CALL - GET (PATH PARAM & QUERY PARAMS)
//
// Test - Get booking details by ID  === using path parameter ===
// Request type - GET 
// Request body - N/A
//
// Test - Get booking details by ID  === using query parameter ===
// Request type - GET 
// Request body - N/A
//
// ⚠️ In 'config' file uncomment -> // baseURL: 'https://restful-booker.herokuapp.com', ⚠️ 

import { test, expect } from "@playwright/test"

test("Get booking details by ID - path parameter", async({request}) => {

    const bookingId = 930; // we can pass this as path parameter 

    // sending get request along with PATH PARAMETER
    const response = await request.get(`/booking/${bookingId}`);

    // parse the response and print
    const responseBody = await response.json();
    console.log(responseBody);

    // add assertions
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);

});


test.only("Get booking details by ID - query parameter", async({request}) => {

    const firstname = "Josh";
    const lastname = "Allen";


    // sending get request along with QUERY PARAMETERS
    const response = await request.get("/booking", {params:{firstname, lastname}});

    // parse the response and print
    const responseBody = await response.json();
    console.log(responseBody);

    // add assertions
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);

    // check response should not be empty
    expect(responseBody.length).toBeGreaterThan(0); // verify that array size > 0
    for(const item of responseBody)
    {
        expect(item).toHaveProperty("bookingid");
        expect(typeof item.bookingid).toBe("number");
        expect(item.bookingid).toBeGreaterThan(0);
    }

});

