import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://demoblaze.com/index.html');
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.locator('#loginusername').fill('AndyAQA');
  await page.locator('#loginpassword').fill('User-123');
  await page.getByRole('button', { name: 'Log in' }).click();
  await expect(page.getByRole('link', { name: 'PRODUCT STORE' })).toBeVisible();
  await expect(page.locator('#navbarExample')).toContainText('About us');
  await page.getByRole('link', { name: 'About us' }).click();
  await expect(page.locator('#videoModalLabel')).toContainText('About us');
  await page.locator('#videoModal').getByText('Close', { exact: true }).click();
  await expect(page.locator('#nava')).toMatchAriaSnapshot(`
    - link "PRODUCT STORE":
      - /url: index.html
      - img
      - text: ""
    `);
  await page.getByRole('link', { name: 'Log out' }).click();
});