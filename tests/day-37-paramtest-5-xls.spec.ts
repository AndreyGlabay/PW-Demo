// PARAMETERIZATION #5
// Using test data from external XLS file

import { test, expect } from '@playwright/test';
import fs from 'fs';
import * as XLSX from 'xlsx';

// install XLS parser -> in TERMINAL run the command:
// npm install xlsx

// Loaded XLSX file
// XLS file = file --> workbook --> sheets --> rows & columns
const excelPath = "testdata/data.xlsx";
const workbook = XLSX.readFile(excelPath);
const sheetNames = workbook.SheetNames[0]; // return all sheetNames from the workbook
const workSheet = workbook.Sheets[sheetNames];

// convert XLSX sheet into JSON
const loginData:any = XLSX.utils.sheet_to_json(workSheet);


// main test
test.describe('Login Data Driven Test', async() => {

    for (const {email, password, validity} of loginData) { // place 'data' var instead of array {email, password, validity} or [email, password, validity]

        test(`Login test with email: ${email} and password: ${password}`, async ({ page }) => { // add 'data' var to params
            await page.goto('https://demowebshop.tricentis.com/login');

            // Fill login form
            await page.locator('#Email').fill(email);
            await page.locator('#Password').fill(password);
            await page.locator('input[value="Log in"]').click();

            if (validity.toLowerCase() === 'valid') {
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


