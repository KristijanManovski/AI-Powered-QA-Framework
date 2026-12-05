const { test, expect } = require('@playwright/test');

test('Successful login with valid credentials', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');

  await page.getByPlaceholder('Username').fill('standard_user');

  await page.getByPlaceholder('Password').fill('secret_sauce');

  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/inventory.html/);

  await expect(page.getByText('Products')).toBeVisible();

});

test('Login with invalid password', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');

  await page.getByPlaceholder('Username').fill('standard_user');

  await page.getByPlaceholder('Password').fill('wrong_password');

  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.getByText(
    'Epic sadface: Username and password do not match any user in this service'
  )).toBeVisible();

});

test('Login with empty credentials', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');

  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.getByText(
    'Epic sadface: Username is required'
  )).toBeVisible();

});

