

const { test, expect } = require('@playwright/test');
const { login } = require('../helpers/login');

test.describe('SauceDemo Inventory Tests', () => {

  test.beforeAll(async () => {
    console.log('Starting inventory test suite');
  });

  test.beforeEach(async ({ page }) => {

    await page.goto('/');

    await login(page, 'standard_user', 'secret_sauce');

    await expect(page).toHaveURL(/inventory.html/);

    await expect(
      page.getByTestId('title')
    ).toHaveText('Products');

  });

  test.afterEach(async ({}, testInfo) => {
    console.log(`Finished: ${testInfo.title}`);
    console.log(`Status: ${testInfo.status}`);
  });

  test.afterAll(async () => {
    console.log('Inventory test suite completed');
  });

  // TC05 - Verify Product Inventory
  test('Verify that six products are displayed', async ({ page }) => {

    await expect(
      page.getByTestId('inventory-item')
    ).toHaveCount(6);

    await expect(
      page.getByTestId('inventory-item-name').first()
    ).toBeVisible();

  });

  // TC06 - Sort Products A-Z
  test('Sort products alphabetically A to Z', async ({ page }) => {

    await page.getByTestId('product-sort-container')
      .selectOption('az');

    const productNames = await page
      .getByTestId('inventory-item-name')
      .allTextContents();

    const sortedProductNames = [...productNames].sort(
      (a, b) => a.localeCompare(b)
    );

    expect(productNames).toEqual(sortedProductNames);

  });

});
