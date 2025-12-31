// PARAMETERIZATION #4
// Using test data from external CSV file

import { test, expect } from '@playwright/test';
import fs from 'fs';
import {parse} from 'csv-parse/sync';

// install CSV parser -> in TERMINAL run the command:
// npm install csv-parse

// Reading data from CSV
const csvPath = "testdata/data.csv";
const fileContent = fs.readFileSync(csvPath, 'utf-8');

// From file content we need to grab all data line-by-line -> need to parse CSV-file
// const records = parse(fileContent, {columns:true, skip_empty_lines:true});

type LoginRow = { email: string; password: string; validity: string };

// parse and type the result
const records: LoginRow[] = parse<LoginRow>(fileContent, {
    columns: true,
    skip_empty_lines: true,
}) as unknown as LoginRow[];


// main test
test.describe('Login Data Driven Test', async () => {

    for (const data of records) { // place 'data' var instead of array {email, password, validity} or [email, password, validity]

        test(`Login test with email: ${data.email} and password: ${data.password}`, async ({ page }) => { // add 'data' var to params
            await page.goto('https://demowebshop.tricentis.com/login');

            // Fill login form
            await page.locator('#Email').fill(data.email);
            await page.locator('#Password').fill(data.password);
            await page.locator('input[value="Log in"]').click();

            if (data.validity.toLowerCase() === 'valid') {
                // Assert logout link is visible - indicates successful login
                const logoutLink = page.locator('a[href="/logout"]');
                await expect(logoutLink).toBeVisible({ timeout: 5000 });

            } else {
                // Assert error message is visible
                const errorMessage = page.locator('.validation-summary-errors');
                await expect(errorMessage).toBeVisible({ timeout: 5000 });

                // Assert user is still on the login page
                await expect(page).toHaveURL('https://demowebshop.tricentis.com/login');
            }

        });

    }

});


