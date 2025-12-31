// API TESTING - API CALL - PATCH
//
// Test - Partial update booking
// Request type - PATCH
// 
// Pre-requisites:
// ---------------
//  - data - json file
//  - create token
//
// 1. Create a booking -> POST -> bookingId
// 2. Create token + capture bookingId ^ -> PATCH, Partial update booking 
// (achive API chaining concept: what we get in 1st response (POST) - we will use in 2nd request (PATCH))
//
// ⚠️ In 'config' file uncomment -> // baseURL: 'https://restful-booker.herokuapp.com', ⚠️ 

import { test, expect } from "@playwright/test"
import fs from "fs";

// utility function returns JSON file data
function readJson(filePath:string){
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
}

test("Partial update booking (PATCH)", async({request}) => {

    // 1. Create a booking -> POST -> bookingId
    const requestBody = readJson("testdata/post_request_body.json");
    const createResponse = await request.post("/booking", {data:requestBody});
    expect(createResponse.ok()).toBeTruthy();

    const responsebody = await createResponse.json();
    const bookingid = responsebody.bookingid; // extracting bookingid from the response body
    console.log("Print booking ID: ", bookingid);

    // 2. Create token + capture bookingId ^ -> PATCH, Partial update booking 

    // token creation
    const tokenRequestBody = readJson("testdata/token_request_body.json");
    const tokenresponse = await request.post("/auth", {data:tokenRequestBody});
    expect(tokenresponse.ok()).toBeTruthy();

    const tokenresponcebody = await tokenresponse.json();
    const token = tokenresponcebody.token;
    console.log("Token ===> ", token);

    // sending partial update (PATCH)
    const patchrequestbody = readJson("testdata/patch_request_body.json");
    const partialupdateresponse = await request.patch(`/booking/${bookingid}`, {headers:{"Cookie":`token=${token}`}, data:patchrequestbody});
    expect(partialupdateresponse.ok()).toBeTruthy();
    expect(partialupdateresponse.status()).toBe(200);

    const partialupdateresponsebody = await partialupdateresponse.json();
    console.log(partialupdateresponsebody);
    console.log("Booking details updated successfully! 🎉");

});

