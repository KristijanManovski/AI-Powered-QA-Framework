
const { test, expect } = require('@playwright/test');
const { login } = require('./helpers/login');

test.describe('SauceDemo Authentication Tests', () => {

  test.beforeAll(async () => {
    console.log('Starting authentication test suite');
  });

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test.afterEach(async ({}, testInfo) => {
    console.log(`Finished: ${testInfo.title}`);
    console.log(`Status: ${testInfo.status}`);
  });

  test.afterAll(async () => {
    console.log('Authentication test suite completed');
  });

  // TC01 - Successful Login
  test('Successful login with valid credentials', async ({ page }) => {

    await login(page, 'standard_user', 'secret_sauce');

    await expect(page).toHaveURL(/inventory.html/);

    await expect(
      page.getByRole('heading', { name: 'Products' })
    ).toBeVisible();

  });

  // TC02 - Invalid Password
  test('Login with invalid password', async ({ page }) => {

    await login(page, 'standard_user', 'wrong_password');

    await expect(
      page.getByTestId('error')
    ).toContainText(
      'Username and password do not match any user in this service'
    );

    await expect(page).not.toHaveURL(/inventory.html/);

  });

  // TC03 - Empty Credentials
  test('Login with empty credentials', async ({ page }) => {

    await page.getByRole('button', { name: 'Login' }).click();

    await expect(
      page.getByTestId('error')
    ).toContainText('Username is required');

  });

  // TC04 - Locked Out User
  test('Login with locked out user', async ({ page }) => {

    await login(page, 'locked_out_user', 'secret_sauce');

    await expect(
      page.getByTestId('error')
    ).toContainText('Sorry, this user has been locked out');

    await expect(page).not.toHaveURL(/inventory.html/);

  });

});

