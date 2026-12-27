
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { InventoryPage } = require('../../pages/InventoryPage');

const USERNAME = 'standard_user';
const PASSWORD = 'secret_sauce';

test.describe('Day 10 - Cross Browser Testing', () => {

  let loginPage;
  let inventoryPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);

    await loginPage.navigate();
  });

  test('TC01 - Login page loads correctly', async ({ page }) => {
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
  });

  test('TC02 - Successful login', async ({ page }) => {
    await loginPage.login(USERNAME, PASSWORD);

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.pageHeading).toBeVisible();
    await expect(inventoryPage.pageHeading).toHaveText('Products');
  });

  test('TC03 - Invalid login validation', async () => {
    await loginPage.login(USERNAME, 'wrong_password');

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText(
      'Username and password do not match any user in this service'
    );
  });

  test('TC04 - Inventory displays six products', async () => {
    await loginPage.login(USERNAME, PASSWORD);

    await inventoryPage.isLoaded();

    await expect(inventoryPage.pageHeading).toHaveText('Products');
    expect(await inventoryPage.getProductCount()).toBe(6);
  });

  test('TC05 - Product sorting A-Z', async () => {
    await loginPage.login(USERNAME, PASSWORD);

    await inventoryPage.isLoaded();
    await inventoryPage.sortProducts('az');

    const productNames = await inventoryPage.getProductNames();
    const sortedNames = [...productNames].sort((a, b) =>
      a.localeCompare(b)
    );

    expect(productNames).toEqual(sortedNames);
  });

  test('TC06 - Add product to cart', async ({ page }) => {
    await loginPage.login(USERNAME, PASSWORD);

    await inventoryPage.isLoaded();

    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();

    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

});
