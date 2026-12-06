const { test, expect } = require('@playwright/test');
const { login } = require('./helpers/login');
const { users } = require('./test-data/users');

test.describe('Day 6 - AI Assisted Automation', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('/');
    });

    test('AI reviewed - successful login', async ({ page }) => {
        await login(
            page,
            users.standard.username,
            users.standard.password
        );

        await expect(page).toHaveURL(/inventory.html/);

        await expect(
            page.locator('.title')
        ).toHaveText('Products');
    });

    test('AI improved - invalid login validation', async ({ page }) => {
        await login(
            page,
            users.invalid.username,
            users.invalid.password
        );

        await expect(page.getByTestId('error'))
            .toBeVisible();

        await expect(page.getByTestId('error'))
            .toContainText('Username and password do not match');

        await expect(page).not.toHaveURL(/inventory.html/);
    });

    test('AI improved - inventory validation', async ({ page }) => {
        await login(
            page,
            users.standard.username,
            users.standard.password
        );

        const inventoryItems = page.getByTestId('inventory-item');

        await expect(inventoryItems).toHaveCount(6);

        await expect(inventoryItems.first()).toBeVisible();
    });

    test('AI reviewed - product sorting A to Z', async ({ page }) => {
        await login(
            page,
            users.standard.username,
            users.standard.password
        );

        const sortDropdown = page.getByTestId('product-sort-container');

        await sortDropdown.selectOption('az');

        const productNames = await page
            .getByTestId('inventory-item-name')
            .allTextContents();

        const expectedNames = [...productNames].sort(
            (a, b) => a.localeCompare(b)
        );

        expect(productNames).toEqual(expectedNames);
    });

    test('AI improved - product details navigation', async ({ page }) => {
        await login(
            page,
            users.standard.username,
            users.standard.password
        );

        const firstProduct = page.getByTestId('inventory-item').first();

        await firstProduct
            .getByTestId('inventory-item-name')
            .click();

        await expect(page).toHaveURL(/inventory-item.html/);

        await expect(
            page.getByTestId('inventory-item-name')
        ).toBeVisible();
    });

});



