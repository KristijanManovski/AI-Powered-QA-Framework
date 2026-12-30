
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { users } = require('./test-data/users');

const STANDARD_USER = users.standard;
const LOCKED_USER = users.lockedOut;
const INVALID_USER = users.invalid;
const EMPTY_USER = users.empty;

async function loginStandardUser(page) {
  const loginPage = new LoginPage(page);

  await loginPage.navigate();
  await loginPage.login(
    STANDARD_USER.username,
    STANDARD_USER.password
  );
}

test.describe('Day 12 - Complete UI Automation Suite', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  // ==========================================
  // LOGIN TESTS
  // ==========================================

  test('TC01 - Login page displays correctly', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
  });

  test('TC02 - Successful login', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login(
      STANDARD_USER.username,
      STANDARD_USER.password
    );

    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('TC03 - Locked out user cannot login', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login(
      LOCKED_USER.username,
      LOCKED_USER.password
    );

    await expect(loginPage.errorMessage).toContainText(
      'locked out'
    );
  });

  test('TC04 - Invalid password displays error', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login(
      INVALID_USER.username,
      INVALID_USER.password
    );

    await expect(loginPage.errorMessage).toContainText(
      'Username and password do not match'
    );
  });

  test('TC05 - Empty credentials display validation error', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login(
      EMPTY_USER.username,
      EMPTY_USER.password
    );

    await expect(loginPage.errorMessage).toContainText(
      'Username is required'
    );
  });

  // ==========================================
  // INVENTORY TESTS
  // ==========================================

  test('TC06 - Inventory page displays Products title', async ({ page }) => {
    await loginStandardUser(page);

    const inventoryPage = new InventoryPage(page);

    await expect(inventoryPage.pageHeading).toHaveText('Products');
  });

  test('TC07 - Inventory displays six products', async ({ page }) => {
    await loginStandardUser(page);

    const inventoryPage = new InventoryPage(page);

    await expect(inventoryPage.inventoryItems).toHaveCount(6);
  });

  test('TC08 - Sort products A-Z', async ({ page }) => {
    await loginStandardUser(page);

    const inventoryPage = new InventoryPage(page);

    await inventoryPage.sortProducts('az');

    const names = await inventoryPage.getProductNames();
    const expected = [...names].sort((a, b) => a.localeCompare(b));

    expect(names).toEqual(expected);
  });

  test('TC09 - Sort products Z-A', async ({ page }) => {
    await loginStandardUser(page);

    const inventoryPage = new InventoryPage(page);

    await inventoryPage.sortProducts('za');

    const names = await inventoryPage.getProductNames();
    const expected = [...names].sort((a, b) => b.localeCompare(a));

    expect(names).toEqual(expected);
  });

  test('TC10 - Sort products by price low to high', async ({ page }) => {
    await loginStandardUser(page);

    const inventoryPage = new InventoryPage(page);

    await inventoryPage.sortProducts('lohi');

    const priceElements = await page
      .getByTestId('inventory-item-price')
      .allTextContents();

    const prices = priceElements.map(price =>
      Number(price.replace('$', ''))
    );

    const expected = [...prices].sort((a, b) => a - b);

    expect(prices).toEqual(expected);
  });

  test('TC11 - Sort products by price high to low', async ({ page }) => {
    await loginStandardUser(page);

    const inventoryPage = new InventoryPage(page);

    await inventoryPage.sortProducts('hilo');

    const priceElements = await page
      .getByTestId('inventory-item-price')
      .allTextContents();

    const prices = priceElements.map(price =>
      Number(price.replace('$', ''))
    );

    const expected = [...prices].sort((a, b) => b - a);

    expect(prices).toEqual(expected);
  });

  test('TC12 - Open product details', async ({ page }) => {
    await loginStandardUser(page);

    const inventoryPage = new InventoryPage(page);

    const firstProductName = await inventoryPage.productNames.first().textContent();

    await inventoryPage.openFirstProduct();

    await expect(inventoryPage.productDetailsName).toHaveText(
      firstProductName.trim()
    );
  });

  // ==========================================
  // CART TESTS
  // ==========================================

  test('TC13 - Add product to cart', async ({ page }) => {
    await loginStandardUser(page);

    const inventoryPage = new InventoryPage(page);

    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();

    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

  test('TC14 - Remove product from cart', async ({ page }) => {
    await loginStandardUser(page);

    const inventoryPage = new InventoryPage(page);

    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();

    await expect(inventoryPage.cartBadge).toHaveText('1');

    await page.getByTestId('remove-sauce-labs-backpack').click();

    await expect(inventoryPage.cartBadge).toHaveCount(0);
  });

  test('TC15 - Cart displays added product', async ({ page }) => {
    await loginStandardUser(page);

    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();

    await page.locator('.shopping_cart_link').click();

    await expect(page).toHaveURL(/cart\.html/);

    await expect(page.locator('.cart_item')).toHaveCount(1);

    await expect(page.locator('.cart_item')).toContainText(
      'Sauce Labs Backpack'
    );
  });

  // ==========================================
  // CHECKOUT TESTS
  // ==========================================

  test('TC16 - Checkout requires first name', async ({ page }) => {
    await loginStandardUser(page);

    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();

    await page.locator('.shopping_cart_link').click();

    await page.getByTestId('checkout').click();

    await page.getByTestId('continue').click();

    await expect(page.getByTestId('error')).toContainText(
      'First Name is required'
    );
  });

  test('TC17 - Complete checkout successfully', async ({ page }) => {
    await loginStandardUser(page);

    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();

    await page.locator('.shopping_cart_link').click();

    await page.getByTestId('checkout').click();

    await page.getByTestId('firstName').fill('QA');
    await page.getByTestId('lastName').fill('Tester');
    await page.getByTestId('postalCode').fill('1000');

    await page.getByTestId('continue').click();

    await expect(page).toHaveURL(/checkout-step-two\.html/);

    await page.getByTestId('finish').click();

    await expect(page.locator('.complete-header')).toHaveText(
      'Thank you for your order!'
    );
  });

  // ==========================================
  // SESSION TESTS
  // ==========================================

  test('TC18 - User can logout successfully', async ({ page }) => {
    await loginStandardUser(page);

    await page.getByRole('button', { name: 'Open Menu' }).click();

    await page.getByRole('link', { name: 'Logout' }).click();

    await expect(page).toHaveURL(/saucedemo\.com\/?$/);

    await expect(page.getByPlaceholder('Username')).toBeVisible();
  });

});
