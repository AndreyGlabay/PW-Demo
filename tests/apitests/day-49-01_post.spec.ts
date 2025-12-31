// API TESTING - API CALL - POST (STATIC BODY)
//
// Test - Create booking
// Request type - POST 
// Request body - === Static body ===
//
// ⚠️ In 'config' file uncomment -> // baseURL: 'https://restful-booker.herokuapp.com', ⚠️ 

import { test, expect } from "@playwright/test"
import { request } from "http";

test("Create POST request using static body", async ({ request }) => {
    
    // request body
    const requestBody = {
        "firstname": "Alice",
        "lastname": "Aliceson",
        "totalprice": 1000,
        "depositpaid": true,
        "bookingdates": {
            "checkin": "2018-01-01",
            "checkout": "2019-01-01"
        },
        "additionalneeds": "Nature"
    }

    // send post request
    const response = await request.post("/booking", {data: requestBody});
    const responseBody = await response.json(); // extract the body from the response 
    console.log(responseBody); // print response body

    // Validate status
    expect(response.status()).toBe(200); // validate status code
    expect(response.ok()).toBeTruthy(); // validate status message
    
    // Validate responce body attributes 
    expect(responseBody).toHaveProperty("bookingid"); // verify 'bookingid' property exists (value auto gener.) 
    expect(responseBody).toHaveProperty("booking"); // verify 'booking' property exists 
    expect(responseBody).toHaveProperty("booking.additionalneeds"); // verify 'additionalneeds' property exists

    // validate booking details
    const booking = responseBody.booking;
    expect(booking).toMatchObject({
        "firstname": "Alice",
        "lastname": "Aliceson",
        "totalprice": 1000,
        "depositpaid": true,
        "additionalneeds": "Nature"
    })

    // validate booking dates
    expect(booking.bookingdates).toMatchObject({ // verify nested object
            "checkin": "2018-01-01",
            "checkout": "2019-01-01"
        })

});