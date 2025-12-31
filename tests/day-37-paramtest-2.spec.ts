// PARAMETERIZATION #2
// Automate the login

import { test, expect } from '@playwright/test';
import { describe } from 'node:test';

// 2-D array (2-D array - an array, which has rows and columns)
const loginTestData: string[][] = [
    ["laura.taylor1234@example.com", "test123", "valid"], // valid data - expect PASS
    ["invaliduser@example.com", "test321", "invalid"], // invalid data - expect FAIL
    ["validuser@example.com", "testxyz", "invalid"], // invalid data - expect FAIL
    ["", "", "invalid"], // missing data (blank login and passw) - expect FAIL
];




// Also, for multiple-times execution we need a looping statement
// 'forEach' loop works ONLY with SINGLE dimention array
// 'for of' loop will be used
for (const [email, password, validity] of loginTestData) {
    // Those Tests, which are going to executes multiple times, better to keep in Group
    test.describe('Login Data Driven Test', async () => {
        test(`Login test for ${email} and ${password}`, async ({ page }) => { // For multiple iterations the title should be different -> dynamic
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

        })

    })
   
}




