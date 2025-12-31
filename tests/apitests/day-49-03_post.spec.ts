// API TESTING - API CALL - POST (RANDOM/DYNAMIC DATA)
//
// Test - Create booking
// Request type - POST 
// Request body - === random/dynamic data (using 'faker' lib) === 
//
// Pre-requisites:
// ---------------
// Install faker-js library for generating dynamic data
// TERMINAL -> npm install @faker-js/faker
//
// Install 'Luxon'  - 'Luxon' is a library for working with dates and times in JS
// TERMINAL -> npm install luxon
// if in the like -> import { DateTime } from "luxon"; -> error with 'luxon' -> 
// -> run the command -> 
// TERMINAL -> npm i -D @types/luxon
//
// ⚠️ In 'config' file uncomment -> // baseURL: 'https://restful-booker.herokuapp.com', ⚠️ 


import { test, expect } from "@playwright/test"
import { faker } from "@faker-js/faker"
import { DateTime } from "luxon";

test("Create POST request using 'faker' lib", async ({ request }) => {
    
    // data generation using 'faker' lib
    const firstname = faker.person.firstName();
    const lastname = faker.person.lastName();
    const totalprice = faker.number.int({min:100, max:5000});
    const depositpaid = faker.datatype.boolean();
    const checkindate = DateTime.now().toFormat("yyyy-MM-dd");
    const checkoutdate = DateTime.now().plus({ days: 5 }).toFormat("yyyy-MM-dd");
    const additionalneeds = "Nature";

    // request body from 'faker' lib
    const requestBody = {
        "firstname": firstname,
        "lastname": lastname,
        "totalprice": totalprice,
        "depositpaid": depositpaid,
        "bookingdates": {
            "checkin": checkindate,
            "checkout": checkoutdate
        },
        "additionalneeds": additionalneeds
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