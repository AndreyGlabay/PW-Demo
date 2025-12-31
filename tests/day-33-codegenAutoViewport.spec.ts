import { test, expect } from '@playwright/test';

test.use({
  viewport: {
    height: 600,
    width: 800
  }
});

test('test', async ({ page }) => {
  await page.goto('https://demoblaze.com/index.html');
  await expect(page.getByRole('link', { name: 'PRODUCT STORE' })).toBeVisible();
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.locator('#loginusername').click();
  await page.locator('#loginusername').fill('AndyAQA');
  await page.locator('#loginpassword').click();
  await page.locator('#loginpassword').fill('User-123');
  await page.getByRole('button', { name: 'Log in' }).click();
  await expect(page.locator('#cat')).toContainText('CATEGORIES');
  await page.getByRole('link', { name: 'Phones' }).click();
  await expect(page.getByRole('link').filter({ hasText: /^$/ }).nth(1)).toBeVisible();
  await expect(page.locator('#tbodyid')).toContainText('$360');
});