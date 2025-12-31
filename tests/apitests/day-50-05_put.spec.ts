// API TESTING - API CALL - PUT
//
// Test - Update booking
// Request type - PUT 
// 
// Pre-requisites:
// ---------------
//  - data - json file
//  - create token
//
// 1. Create a booking -> POST -> bookingId
// 2. Create token + capture bookingId ^ -> PUT, Update booking 
// (achive API chaining concept: what we get in 1st response (POST) - we will use in 2nd request (PUT))
//
// ⚠️ In 'config' file uncomment -> // baseURL: 'https://restful-booker.herokuapp.com', ⚠️ 

import { test, expect } from "@playwright/test"
import fs from "fs";

// utility function returns JSON file data
function readJson(filePath:string){
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
}

test("Update booking (PUT)", async({request}) => {

    // 1. Create a booking -> POST -> bookingId
    const requestBody = readJson("testdata/post_request_body.json");
    const createResponse = await request.post("/booking", {data:requestBody});
    expect(createResponse.ok()).toBeTruthy();

    const responsebody = await createResponse.json();
    const bookingid = responsebody.bookingid; // extracting bookingid from the response body
    console.log("Print booking ID: ", bookingid);

    // 2. Create token + capture bookingId ^ -> PUT, Update booking 

    // token creation
    const tokenRequestBody = readJson("testdata/token_request_body.json");
    const tokenresponse = await request.post("/auth", {data:tokenRequestBody});
    expect(tokenresponse.ok()).toBeTruthy();

    const tokenresponcebody = await tokenresponse.json();
    const token = tokenresponcebody.token;
    console.log("Token ===> ", token);

    // sending update (PUT)
    const updaterequestbody = readJson("testdata/put_request_body.json");
    const updateresponse = await request.put(`/booking/${bookingid}`, {headers:{"Cookie":`token=${token}`}, data:updaterequestbody});
    expect(updateresponse.ok()).toBeTruthy();
    expect(updateresponse.status()).toBe(200);

    const updateresponsebody = await updateresponse.json();
    console.log(updateresponsebody);
    console.log("Booking details updated successfully! 🎉");

});

