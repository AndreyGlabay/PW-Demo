// HOOKS

import {test, expect} from "@playwright/test"

// STEP-A (e.g. open app) - before execution of ALL tests we like to execute STEP-A
// -> need to use Hook:
test.beforeAll("BeforeAll", async() =>{
    console.log("===== Before ALL =====")
});

// STEP-1 (e.g. log in) -> before execution of every test we like to execute STEP-1 
// -> need to use Hook:
test.beforeEach("BeforeEach", async() =>{
    console.log("Before Each...........")
});

// STEP-2 (e.g. log out) -> after execution of every test we like to execute STEP-2
// -> need to use Hook:
test.afterEach("AfterEach", async() =>{
    console.log("After Each...........")
});

// STEP-B (e.g. close app) - after execution of ALL tests we like to execute STEP-A
// -> need to use Hook:
test.afterAll("AfterAll", async() =>{
    console.log("===== After ALL =====")
});

// There are only 4 hooks available:
// - beforeAll();
// - beforeEach();
// - afterEach();
// - afterAll();


test("Test-1", async() => {
    console.log("This is Test-1 ....");
});

test("Test-2", async() => {
    console.log("This is Test-2 ....");
});

 test("Test-3", async() => {
    console.log("This is Test-3 ....");
});

test("Test-4", async() => {
    console.log("This is Test-4 ....");
});



