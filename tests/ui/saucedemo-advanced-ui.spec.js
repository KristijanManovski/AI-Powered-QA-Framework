
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { InventoryPage } = require('../../pages/InventoryPage');
const { users } = require('../test-data/users');

test.describe('Day 8 - Advanced Playwright UI Tests', () => {

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.login(
      users.standard.username,
      users.standard.password
    );

    await expect(page).toHaveURL(/inventory.html/);
  });

  // TEST 01 - Dropdown selection

  test('TC01 - Sort products by name Z to A', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    await inventoryPage.sortProducts('za');

    const names = await inventoryPage.getProductNames();

    expect(names).toHaveLength(6);

    const expectedNames = [...names].sort(
      (a, b) => b.localeCompare(a)
    );

    expect(names).toEqual(expectedNames);
  });

  // TEST 02 - Dropdown selection by price

  test('TC02 - Sort products by price low to high', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    await inventoryPage.sortProducts('lohi');

    const prices = await page
      .locator('.inventory_item_price')
      .allTextContents();

    const numericPrices = prices.map(price =>
      Number(price.replace('$', ''))
    );

    expect(numericPrices).toHaveLength(6);

    const expectedPrices = [...numericPrices].sort(
      (a, b) => a - b
    );

    expect(numericPrices).toEqual(expectedPrices);
  });

  // TEST 03 - Dropdown selection by price

  test('TC03 - Sort products by price high to low', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    await inventoryPage.sortProducts('hilo');

    const prices = await page
      .locator('.inventory_item_price')
      .allTextContents();

    const numericPrices = prices.map(price =>
      Number(price.replace('$', ''))
    );

    expect(numericPrices).toHaveLength(6);

    const expectedPrices = [...numericPrices].sort(
      (a, b) => b - a
    );

    expect(numericPrices).toEqual(expectedPrices);
  });

  // TEST 04 - Checkbox / Add to cart

  test('TC04 - Add a product to cart', async ({ page }) => {
    const addToCartButton = page
      .getByTestId('add-to-cart-sauce-labs-backpack');

    await addToCartButton.click();

    await expect(
      page.getByTestId('remove-sauce-labs-backpack')
    ).toBeVisible();

    await expect(
      page.locator('.shopping_cart_badge')
    ).toHaveText('1');
  });

  test('TC05 - Open shopping cart', async ({ page }) => {
    await page
      .getByTestId('add-to-cart-sauce-labs-backpack')
      .click();

    await page.locator('.shopping_cart_link').click();

    await expect(page).toHaveURL(/cart.html/);

    await expect(
      page.locator('.cart_item .inventory_item_name')
    ).toHaveText('Sauce Labs Backpack');
  });

  // TEST 06 - Remove product from cart

  test('TC06 - Remove product from shopping cart', async ({ page }) => {
    await page
      .getByTestId('add-to-cart-sauce-labs-backpack')
      .click();

    await page.locator('.shopping_cart_link').click();

    await page
      .getByTestId('remove-sauce-labs-backpack')
      .click();

    await expect(
      page.locator('.cart_item')
    ).toHaveCount(0);

    await expect(
      page.locator('.shopping_cart_badge')
    ).toHaveCount(0);
  });

  // TEST 07 - Checkout form

  test('TC07 - Validate checkout form required fields', async ({ page }) => {
    await page
      .getByTestId('add-to-cart-sauce-labs-backpack')
      .click();

    await page.locator('.shopping_cart_link').click();

    await page.getByTestId('checkout').click();

    await expect(page).toHaveURL(/checkout-step-one.html/);

    await page.getByTestId('continue').click();

    await expect(page.getByTestId('error'))
      .toContainText('First Name is required');
  });


  // TEST 08 - Checkout form validation

  test('TC08 - Validate missing last name', async ({ page }) => {
    await page
      .getByTestId('add-to-cart-sauce-labs-backpack')
      .click();

    await page.locator('.shopping_cart_link').click();

    await page.getByTestId('checkout').click();

    await page.getByTestId('firstName').fill('John');

    await page.getByTestId('postalCode').fill('1000');

    await page.getByTestId('continue').click();

    const errorMessage = page.getByTestId('error');

    await expect(errorMessage).toBeVisible();

    await expect(errorMessage).toContainText('Error: Last Name is required');
  });


  test('TC09 - Complete checkout form and verify overview', async ({ page }) => {
    await page
      .getByTestId('add-to-cart-sauce-labs-backpack')
      .click();

    await page.locator('.shopping_cart_link').click();

    await page.getByTestId('checkout').click();

    await expect(page).toHaveURL(/checkout-step-one.html/);

    await page.getByTestId('firstName').fill('John');
    await page.getByTestId('lastName').fill('Smith');
    await page.getByTestId('postalCode').fill('1000');

    await page.getByTestId('continue').click();

    // Verify that checkout successfully advanced
    await expect(page).toHaveURL(/checkout-step-two.html/);

    // Verify the product in the checkout overview
    await expect(
      page.locator('.cart_item .inventory_item_name')
    ).toHaveText('Sauce Labs Backpack');

    // Verify subtotal
    await expect(
      page.locator('.summary_subtotal_label')
    ).toHaveText('Item total: $29.99');
  });

});