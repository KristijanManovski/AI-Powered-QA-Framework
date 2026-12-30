const { test, expect } = require('../fixtures');
const { config } = require('../../config/api.config');
const apiTestData = require('../../api/test-data/playwright-api-test-data.json');

const { testData, expectedStatusCodes } = apiTestData;

test.describe('Day 18 - UI and API Integration', () => {

  test('TC01 - API validation followed by UI login', async ({ apiClient, page }) => {

    // STEP 1: API validation
    const apiResponse = await apiClient.get(
      config.endpoints.singlePost(testData.existingPostId)
    );

    expect(apiResponse.status()).toBe(expectedStatusCodes.GET);

    const post = await apiResponse.json();

    expect(post.id).toBe(testData.existingPostId);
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
