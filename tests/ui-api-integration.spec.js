
const { test, expect } = require('@playwright/test');

test.describe('Day 18 - UI and API Integration', () => {

    test('TC01 - API validation followed by UI login', async ({ request, page }) => {

        // STEP 1: API validation
        const apiResponse = await request.get(
            'https://jsonplaceholder.typicode.com/posts/1'
        );

        expect(apiResponse.status()).toBe(200);

        const post = await apiResponse.json();

        expect(post.id).toBe(1);
        expect(post.title).toBeTruthy();

        // STEP 2: UI validation
        await page.goto('https://www.saucedemo.com/');

        await page.locator('[data-test="username"]').fill('standard_user');
        await page.locator('[data-test="password"]').fill('secret_sauce');

        await page.locator('[data-test="login-button"]').click();

        await expect(page.locator('.title'))
            .toHaveText('Products');

        await expect(
            page.getByTestId('inventory-item-name')
                .filter({ hasText: 'Sauce Labs Backpack' })
        ).toBeVisible();

    });

});
