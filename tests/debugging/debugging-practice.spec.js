
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { InventoryPage } = require('../../pages/InventoryPage');
const { users } = require('../test-data/users');

test.describe('Day 11 - Debugging Practice', () => {

  let loginPage;
  let inventoryPage;

  test.beforeEach(async ({ page }) => {
    // Capture browser console errors.
    page.on('console', message => {
      if (message.type() === 'error') {
        console.log(`[Browser Console Error] ${message.text()}`);
      }
    });

    // Capture uncaught JavaScript errors.
    page.on('pageerror', error => {
      console.log(`[Page Error] ${error.message}`);
    });

    // Capture unsuccessful HTTP responses for investigation.
    page.on('response', response => {
      if (response.status() >= 400) {
        console.log(
          `[HTTP Error] ${response.status()} ${response.url()}`
        );
      }
    });

    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);

    await loginPage.navigate();
    await loginPage.login(
      users.standard.username,
      users.standard.password
    );
  });

  test('TC01 - Debug successful login flow', async ({ page }) => {
    await test.step('Verify successful navigation', async () => {
      await expect(page).toHaveURL(/inventory\.html/);
    });

    await test.step('Verify inventory page is visible', async () => {
      await expect(inventoryPage.pageHeading).toHaveText('Products');
      await expect(inventoryPage.inventoryItems).toHaveCount(6);
    });
  });

  test('TC02 - Debug inventory product count', async () => {
    await test.step('Wait for inventory page', async () => {
      await inventoryPage.isLoaded();
    });

    await test.step('Check product count', async () => {
      await expect(inventoryPage.inventoryItems).toHaveCount(6);
    });
  });

  test('TC03 - Debug product sorting', async () => {
    await test.step('Select A-Z sorting', async () => {
      await inventoryPage.sortProducts('az');
    });

    await test.step('Verify sorting selection', async () => {
      await expect(inventoryPage.sortDropdown).toHaveValue('az');
    });

    await test.step('Verify product names are sorted', async () => {
      const names = await inventoryPage.getProductNames();

      const expectedNames = [...names].sort((a, b) =>
        a.localeCompare(b)
      );

      expect(names).toEqual(expectedNames);
    });
  });

});
