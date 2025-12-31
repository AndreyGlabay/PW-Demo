// API TESTING - API CALL - POST (JSON FILE)
//
// Test - Create booking
// Request type - POST 
// Request body - === JSON file === 
//
// ⚠️ In 'config' file uncomment -> // baseURL: 'https://restful-booker.herokuapp.com', ⚠️ 

import { test, expect } from "@playwright/test"
import fs from "fs";

test("Create POST request using JSON file", async ({ request }) => {
    
    // read data from json (request body)
    const jsonFile = "testdata/post_request_body.json";
    const requestBody:any = JSON.parse(fs.readFileSync(jsonFile, 'utf-8'));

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
        "firstname": requestBody.firstname,
        "lastname": requestBody.lastname,
        "totalprice": requestBody.totalprice,
        "depositpaid": requestBody.depositpaid,
        "additionalneeds": requestBody.additionalneeds
    })

    // validate booking dates
    expect(booking.bookingdates).toMatchObject({ // verify nested object
            "checkin": requestBody.bookingdates.checkin,
            "checkout": requestBody.bookingdates.checkout
        })

});