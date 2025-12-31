// API TESTING - API CALL - DELETE (E2E)
//
// Test - Delete booking
// Request type - DELETE
// 
// Pre-requisites:
// ---------------
//  - data - json file
//  - create token
//
// 1. Create a new booking -> POST
// 2. Get booking detaols -> GET
// 3. Update booking (token) -> PUT
// 4. Delete booking (token) -> DELETE
//
// ⚠️ In 'config' file uncomment -> // baseURL: 'https://restful-booker.herokuapp.com', ⚠️ 

import { test, expect } from "@playwright/test"
import fs from "fs";

// utility function returns JSON file data
function readJson(filePath:string){
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
}

test("Delete booking end-to-end (DELETE)", async({request}) => {

    // 1. Create a new booking -> POST
    const postrequestBody = readJson("testdata/post_request_body.json");
    const postresponse = await request.post("/booking", {data:postrequestBody});
    const postresponseBody = await postresponse.json(); 
    console.log(postresponseBody); 
    const bookingid = postresponseBody.bookingid;
    console.log("Booking is created!");
    console.log("Booking ID ===> ", bookingid);

    // 2. Get booking detaols -> GET
    const getresponse = await request.get(`/booking/${bookingid}`);
    const getresponsebody = await getresponse.json();
    console.log("Booking details are...");
    console.log(getresponsebody);

    // token creation
    const tokenRequestBody = readJson("testdata/token_request_body.json");
    const tokenresponse = await request.post("/auth", {data:tokenRequestBody});
    const tokenresponcebody = await tokenresponse.json();
    const token = tokenresponcebody.token;
    console.log("Token ===> ", token);

    // 3. Update booking (token) -> PUT
    const updaterequestbody = readJson("testdata/put_request_body.json");
    const updateresponse = await request.put(`/booking/${bookingid}`, {headers:{"Cookie":`token=${token}`}, data:updaterequestbody});
    const updateresponsebody = await updateresponse.json();
    console.log("Booking details updated successfully...");
    console.log(updateresponsebody);


    // 4. Delete booking (token) -> DELETE
    const deleteresponse = await request.delete(`/booking/${bookingid}`, {headers:{"Cookie":`token=${token}`}});
    expect(deleteresponse.statusText()).toBe("Created");
    expect(deleteresponse.status()).toBe(201);
    console.log("Booking successfully deleted! 🎉");

});

