// GROUPING

import {test, expect} from "@playwright/test"

// By default tests executes in parallel, and will NOT be printed in Order: Test-3..., Test-1..., ....
// To executes them in serial mode -> in config needs to turn off 'fullyParallel: true,' -> 'fullyParallel: false,' ->
// -> Test-1..., Test-2...,  Test-3...,, ....

// Group the tests 
// For group the tests - first need to create describe log ->  '.describe(()=>{})'
// -> and put tests for grouping there 
test.describe('Group-1', async()=>{
    test("Test-1", async() => {
        console.log("This is Test-1 ....");
    });

    test("Test-2", async() => {
        console.log("This is Test-2 ....");
    });

});

test.describe('Group-2', async()=>{
    test("Test-3", async() => {
        console.log("This is Test-3 ....");
    });

    test("Test-4", async() => {
        console.log("This is Test-4 ....");
    });
});

// To execute tests only from specific group - execute command:
// npx playwright test tests/day-35-grouping.spec.ts --grep Group-1





