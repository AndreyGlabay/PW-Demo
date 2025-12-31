// API TESTING - AUTHENTICATIONS
// 
// Auth types:
// 1. No Auth (public API)
// 2. Basic Auth = Preemptive (username & password)
// 3. Bearer token
// 4. API key auth
// 
// ⚠️ In 'config' file comment (turn OFF) -> // baseURL: 'https://restful-booker.herokuapp.com', ⚠️ 

import { test, expect } from "@playwright/test"

// 1. No Auth (public API)
test("Public API - No Auth", async({request}) => {
    const response = await request.get("https://jsonplaceholder.typicode.com/posts/1");
    expect(response.ok()).toBeTruthy();
    const responseBody = await response.json();
    console.log(responseBody);
});

// 2. Basic Auth = Preemptive (username & password)
test("Basic Auth", async({request}) => {
    const response = await request.get("https://httpbin.org/basic-auth/user/pass", {
                                        headers:{
                                            Authorization:`Basic `+Buffer.from("user:pass").toString("base64")
                                        }
                                    });
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);
    
});


// 3.A. Bearer token - return GitHub REPOS CREATED BY USER
test("Bearer Token Auth - Example-1", async({request}) => {
    const bearerToken = process.env.GITHUB_TOKEN || 'REDACTED_GITHUB_TOKEN';
    const response = await request.get("https://api.github.com/user/repos", {
                                        headers:{
                                            Authorization:`Bearer ${bearerToken}`
                                        }
                                    });
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);
    console.log(await response.json());
    
});


// 3.B. Bearer token - return GitHub USER INFO
test("Bearer Token Auth - Example-2", async({request}) => {
    const bearerToken = process.env.GITHUB_TOKEN || 'REDACTED_GITHUB_TOKEN';
    const response = await request.get("https://api.github.com/user", {
                                        headers:{
                                            Authorization:`Bearer ${bearerToken}`
                                        }
                                    });
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);
    console.log(await response.json());
    
});


// 4.A. API key auth (API key ia a part of the parems - mostly a part of query param)
test("API Key auth - Example-1", async({request}) => {
    const response = await request.get("https://api.openweathermap.org/data/2.5/weather", { // find url in docs
                                        params:{
                                            // key name 'q' - acc to resource API docs
                                            // value - city name OR coordinates
                                            q: "Odesa", 
                                            
                                            // key name 'appid' - acc to resource API docs
                                            // value - find in the site on the API key section
                                            appid: process.env.OPENWEATHER_APPID || 'REDACTED_OPENWEATHER_APPID' 
                                        }
                                    });
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);
    console.log(await response.json());
    
});


// 4.B. API key auth (API key ia a part of the parems - mostly a part of query param)
test.only("API Key auth - Example-2", async({request}) => {
    const response = await request.get("https://api.weatherapi.com/v1/current.json", { // find url in docs
                                        params:{
                                            // key name 'q' - acc to resource API docs
                                            // value - city name 
                                            q: "Odesa", 
                                            
                                            // key name 'key' - acc to resource API docs
                                            // value - find in the site on the API key section
                                            key: process.env.WEATHERAPI_KEY || 'REDACTED_WEATHERAPI_KEY' 
                                        }
                                    });
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);
    console.log(await response.json());
    
});


