const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { users } = require('./test-data/users');
const { products } = require('./test-data/products');

test.describe('Day 7 - POM Inventory Tests', () => {

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.login(
      users.standard.username,
      users.standard.password
    );
  });

  test('Verify product count using InventoryPage', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    await inventoryPage.isLoaded();

    const count = await inventoryPage.getProductCount();

    expect(count).toBe(products.expectedCount);
  });

  test('Sort products A-Z using InventoryPage', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    await inventoryPage.isLoaded();

    await inventoryPage.sortProducts(
      products.sortOptions.nameAZ
    );

    const names = await inventoryPage.getProductNames();

    const expectedNames = [...names].sort(
      (a, b) => a.localeCompare(b)
    );

    expect(names).toEqual(expectedNames);
  });

  test('Open first product details', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    await inventoryPage.isLoaded();

    await inventoryPage.openFirstProduct();

    await expect(page).toHaveURL(/inventory-item.html/);

    await expect(
      page.getByTestId('inventory-item-name').first()
    ).toBeVisible();
  });

});

