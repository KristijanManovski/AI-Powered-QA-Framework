

const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { InventoryPage } = require('../../pages/InventoryPage');
const { users } = require('../test-data/users');

test.describe('Day 7 - POM Login Tests', () => {

  test('Successful login using LoginPage', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.navigate();

    await loginPage.login(
      users.standard.username,
      users.standard.password
    );

    await expect(page).toHaveURL(/inventory.html/);

    await inventoryPage.isLoaded();

    await expect(inventoryPage.pageHeading)
      .toHaveText('Products');

  });

  test('Invalid login using LoginPage', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.login(
      users.invalid.username,
      users.invalid.password
    );

    await expect(loginPage.errorMessage).toContainText(
      'Username and password do not match'
    );

    await expect(page).not.toHaveURL(/inventory.html/);
  });

  test('Locked out login using LoginPage', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.login(
      users.lockedOut.username,
      users.lockedOut.password
    );

    await expect(loginPage.errorMessage).toContainText(
      'locked out'
    );
  });

});
