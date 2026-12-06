
const { test, expect } = require('@playwright/test');
const { loginAsStandardUser, logout } = require('./helpers/auth');

test.describe('Day 9 - Authentication and Session Tests', () => {

  test('TC01 - Successful authentication', async ({ page }) => {
    await loginAsStandardUser(page);

    await expect(page).toHaveURL(/inventory.html/);

    await expect(
      page.getByRole('heading', { name: 'Products' })
    ).toBeVisible();
  });

  test('TC02 - Logout successfully', async ({ page }) => {
    await loginAsStandardUser(page);

    await logout(page);

    await expect(page).toHaveURL(/saucedemo.com/);

    await expect(
      page.getByPlaceholder('Username')
    ).toBeVisible();
  });

  test('TC03 - Inventory requires authentication', async ({ page }) => {
    await page.goto('/inventory.html');

    await expect(page).toHaveURL(/saucedemo.com/);

    await expect(
      page.getByPlaceholder('Username')
    ).toBeVisible();
  });

  test('TC04 - Login page is accessible after logout', async ({ page }) => {
    await loginAsStandardUser(page);

    await logout(page);

    await expect(
      page.getByPlaceholder('Username')
    ).toBeVisible();

    await expect(
      page.getByPlaceholder('Password')
    ).toBeVisible();
  });

  test('TC05 - Browser back after logout does not restore authenticated inventory', async ({ page }) => {
    await loginAsStandardUser(page);

    await logout(page);

    await page.goBack();

    await expect(page).toHaveURL(/saucedemo.com/);

    await expect(
      page.getByPlaceholder('Username')
    ).toBeVisible();
  });

  test('TC06 - Refresh inventory while authenticated', async ({ page }) => {
    await loginAsStandardUser(page);

    await page.reload();

    await expect(page).toHaveURL(/inventory.html/);

    await expect(
      page.getByRole('heading', { name: 'Products' })
    ).toBeVisible();
  });

});
