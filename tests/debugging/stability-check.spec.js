
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { InventoryPage } = require('../../pages/InventoryPage');
const { users } = require('../test-data/users');

test.describe('Day 11 - Test Stability Checks', () => {

  let inventoryPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);

    await loginPage.navigate();

    await loginPage.login(
      users.standard.username,
      users.standard.password
    );

    await inventoryPage.isLoaded();
  });

  test('TC01 - Inventory remains available after repeated sorting', async () => {
    const sortingOptions = ['az', 'za', 'lohi', 'hilo'];

    for (const option of sortingOptions) {
      await test.step(`Apply sorting option: ${option}`, async () => {
        await inventoryPage.sortProducts(option);

        await expect(inventoryPage.sortDropdown).toHaveValue(option);
        await expect(inventoryPage.inventoryItems).toHaveCount(6);
      });
    }
  });

  test('TC02 - Inventory product names remain available', async () => {
    await expect(inventoryPage.productNames).toHaveCount(6);

    const names = await inventoryPage.getProductNames();

    expect(names).toHaveLength(6);

    for (const name of names) {
      expect(name.trim().length).toBeGreaterThan(0);
    }
  });

  test('TC03 - Inventory remains loaded after sorting changes', async () => {
    await inventoryPage.sortProducts('za');

    await expect(inventoryPage.pageHeading).toHaveText('Products');
    await expect(inventoryPage.inventoryItems).toHaveCount(6);

    await inventoryPage.sortProducts('az');

    await expect(inventoryPage.pageHeading).toHaveText('Products');
    await expect(inventoryPage.inventoryItems).toHaveCount(6);
  });

});
