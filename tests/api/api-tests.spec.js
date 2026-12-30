
const { test, expect } = require('../fixtures');
const { config } = require('../../config/api.config');
const apiTestData = require('../../api/test-data/playwright-api-test-data.json');

const { testData, expectedStatusCodes } = apiTestData;

test.describe('Day 15 - Playwright API Automation', () => {

  test('TC01 - GET All Posts', async ({ apiClient }) => {
    const response = await apiClient.get(config.endpoints.posts);

    expect(response.status()).toBe(expectedStatusCodes.GET);

    const data = await response.json();

    expect(Array.isArray(data)).toBeTruthy();
    expect(data.length).toBe(100);
  });

  test('TC02 - GET Single Post', async ({ apiClient }) => {
    const response = await apiClient.get(
      config.endpoints.singlePost(testData.existingPostId)
    );

    expect(response.status()).toBe(expectedStatusCodes.GET);

    const data = await response.json();

    expect(data.id).toBe(testData.existingPostId);
    expect(data.userId).toBe(testData.userId);
    expect(typeof data.title).toBe('string');
  });

  test('TC03 - GET Posts by User ID', async ({ apiClient }) => {
    const response = await apiClient.get(
      config.endpoints.userPosts(testData.userId)
    );

    expect(response.status()).toBe(expectedStatusCodes.GET);

    const data = await response.json();

    expect(data.length).toBeGreaterThan(0);

    for (const post of data) {
      expect(post.userId).toBe(testData.userId);
    }
  });

  test('TC04 - POST Create New Post', async ({ apiClient }) => {
    const response = await apiClient.post(config.endpoints.posts, {
      data: testData.newPost
    });

    expect(response.status()).toBe(expectedStatusCodes.POST);

    const data = await response.json();

    expect(data.id).toBeTruthy();
    expect(data.title).toBe(testData.newPost.title);
    expect(data.userId).toBe(testData.newPost.userId);
  });

  test('TC05 - PUT Update Existing Post', async ({ apiClient }) => {
    const response = await apiClient.put(
      config.endpoints.singlePost(testData.existingPostId),
      {
        data: {
          id: testData.existingPostId,
          ...testData.updatedPost
        }
      }
    );

    expect(response.status()).toBe(expectedStatusCodes.PUT);

    const data = await response.json();

    expect(data.id).toBe(testData.existingPostId);
    expect(data.title).toBe(testData.updatedPost.title);
  });

  test('TC06 - PATCH Update Post Title', async ({ apiClient }) => {
    const response = await apiClient.patch(
      config.endpoints.singlePost(testData.existingPostId),
      {
        data: testData.patchedPost
      }
    );

    expect(response.status()).toBe(expectedStatusCodes.PATCH);

    const data = await response.json();

    expect(data.title).toBe(testData.patchedPost.title);
  });

  test('TC07 - DELETE Existing Post', async ({ apiClient }) => {
    const response = await apiClient.delete(
      config.endpoints.singlePost(testData.existingPostId)
    );

    expect(response.status()).toBe(expectedStatusCodes.DELETE);
  });

  test('TC08 - GET Non-Existing Post', async ({ apiClient }) => {
    const response = await apiClient.get(
      config.endpoints.singlePost(testData.nonExistingPostId)
    );

    expect(response.status()).toBe(expectedStatusCodes.NOT_FOUND);
  });

});
