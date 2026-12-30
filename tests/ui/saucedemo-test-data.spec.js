const { test, expect } = require('@playwright/test');
const { login } = require('../helpers/login');
const { users } = require('../test-data/users');
const { products } = require('../test-data/products');

test.describe('SauceDemo Test Data Management', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('Login using external test data', async ({ page }) => {
    await login(
      page,
      users.standard.username,
      users.standard.password
    );

    await expect(page).toHaveURL(/inventory.html/);
  });

  test('Validate locked out user using test data', async ({ page }) => {
    await login(
      page,
      users.lockedOut.username,
      users.lockedOut.password
    );

    await expect(page.getByTestId('error'))
      .toContainText('locked out');
  });

  test('Validate product count using test data', async ({ page }) => {
    await login(
      page,
      users.standard.username,
      users.standard.password
    );

    await expect(page.getByTestId('inventory-item'))
      .toHaveCount(products.expectedCount);
  });

  test('Sort products using external test data', async ({ page }) => {
    await login(
      page,
      users.standard.username,
      users.standard.password
    );

    await page.getByTestId('product-sort-container')
      .selectOption(products.sortOptions.nameAZ);

    const names = await page
      .getByTestId('inventory-item-name')
      .allTextContents();

    expect(names).toEqual(
      [...names].sort((a, b) => a.localeCompare(b))
    );
  });
});