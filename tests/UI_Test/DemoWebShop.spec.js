import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://demowebshop.tricentis.com/');
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.getByRole('textbox', { name: 'Email:' }).click();
  await page.getByRole('textbox', { name: 'Email:' }).fill('suma.v@abc.com');
  await page.getByRole('textbox', { name: 'Password:' }).click();
  await page.getByRole('textbox', { name: 'Password:' }).fill('Jowin@7676629192');
  await page.getByRole('button', { name: 'Log in' }).click();
  await expect(page.locator('#topcartlink')).toContainText('Shopping cart');
  await page.getByRole('link', { name: 'Computers' }).nth(1).click();
  await page.getByRole('listitem').filter({ hasText: 'Desktops' }).nth(2).click();
  
  await page.getByRole('link', { name: 'Desktops' }).first().click();
  await expect(page.getByRole('link', { name: 'Simple Computer', exact: true })).toBeVisible();
  await page.getByRole('link', { name: 'Simple Computer', exact: true }).click();
});