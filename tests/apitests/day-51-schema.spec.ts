// JSON SCHEMA VALIDATIONS
//
// Prerequisites 
// Install the required packages:
// TERMINAL -> npm install --save-dev playwright ajv
//
// AJV is used for JSON Schema validation

import { test, expect } from "@playwright/test"
import Ajv from "ajv"; // AJV - Another JSON Validator

// 1. JSON Schema validation - Example-1
test('Validate JSON schema - Example-1', async({request}) => {
    const response = await request.get("https://mocktarget.apigee.net/json");
    const responsebody = await response.json();
    console.log(responsebody);

    // Define the JSON schema
    const schema = {
        type: "object",
        properties: {
            firstName: {type: "string"},
            lastName: {type: "string"},
            city: {type: "string"},
            state: {type: "string"}
        },
        required: ["firstName", "lastName", "city", "state"],
        additionalProperties: false
    };

    const ajv = new Ajv();
    const validate = ajv.compile(schema); // returns a validator function
    const isValid = validate(responsebody); //validate(data) check if the response matches the schema
    expect(isValid).toBeTruthy();
});

// 2. JSON Schema validation - Example-2
test.only('Validate JSON schema - Example-2', async({request}) => {
    const response = await request.get("https://jsonplaceholder.typicode.com/posts/1");
    const responsebody = await response.json();
    console.log(responsebody);

    // Define the JSON schema
    const schema = {
        type: "object",
        properties: {
            userId: {type: "integer"},
            id: {type: "integer"},
            title: {type: "string"},
            body: {type: "string"}
        },
        required: ["userId", "id", "title", "body"],
        additionalProperties: false
    };

    const ajv = new Ajv();
    const validate = ajv.compile(schema); // returns a validator function
    const isValid = validate(responsebody); //validate(data) check if the response matches the schema
    expect(isValid).toBeTruthy();
});

