const { ApiClient } = require('../../api/clients/ApiClient');
const { config } = require('../../config/api.config');
const apiTestData = require('../../api/test-data/playwright-api-test-data.json');
const { testData, expectedStatusCodes } = apiTestData;
const { test, expect } = require('../fixtures');

test.describe('API Client Tests', () => {

  test('TC01 - GET request retrieves a post', async ({ apiClient }) => {
    const response = await apiClient.get(
      config.endpoints.singlePost(testData.existingPostId)
    );

    expect(response.status()).toBe(expectedStatusCodes.GET);

    const body = await response.json();

    expect(body.id).toBe(testData.existingPostId);
    expect(body).toHaveProperty('title');
  });

  test('TC02 - POST request creates a post', async ({ apiClient }) => {
    const response = await apiClient.post(config.endpoints.posts, {
      data: testData.newPost
    });

    expect(response.status()).toBe(expectedStatusCodes.POST);

    const body = await response.json();

    expect(body.title).toBe(testData.newPost.title);
    expect(body.body).toBe(testData.newPost.body);
    expect(body.userId).toBe(testData.newPost.userId);
  });

  test('TC03 - PUT request updates a post', async ({ apiClient }) => {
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

    const body = await response.json();

    expect(body.id).toBe(testData.existingPostId);
    expect(body.title).toBe(testData.updatedPost.title);
    expect(body.body).toBe(testData.updatedPost.body);
  });

  test('TC04 - PATCH request updates part of a post', async ({ apiClient }) => {
    const response = await apiClient.patch(
      config.endpoints.singlePost(testData.existingPostId),
      {
        data: testData.patchedPost
      }
    );

    expect(response.status()).toBe(expectedStatusCodes.PATCH);

    const body = await response.json();

    expect(body.title).toBe(testData.patchedPost.title);
  });

  test('TC05 - DELETE request deletes a post', async ({ apiClient }) => {
    const response = await apiClient.delete(
      config.endpoints.singlePost(testData.existingPostId)
    );

    expect(response.status()).toBe(expectedStatusCodes.DELETE);
  });

  test('TC06 - ApiClient rejects a missing request context', async () => {
    expect(() => new ApiClient(null, config.baseURL)).toThrow(
      'Playwright APIRequestContext is required.'
    );
  });

  test('TC07 - ApiClient rejects a missing base URL', async ({ request }) => {
    expect(() => new ApiClient(request, null)).toThrow(
      'A valid API baseURL is required.'
    );
  });

  test('TC08 - ApiClient rejects an empty endpoint path', async ({ apiClient }) => {
    expect(() => apiClient.buildUrl('')).toThrow(
      'API endpoint path must be a non-empty string.'
    );
  });

  test('TC09 - ApiClient rejects a non-string endpoint path', async ({ apiClient }) => {
    expect(() => apiClient.buildUrl(123)).toThrow(
      'API endpoint path must be a non-empty string.'
    );
  });

  test('TC10 - ApiClient normalizes endpoint paths without a leading slash', async ({ apiClient }) => {
    expect(apiClient.buildUrl('posts')).toBe(
      `${config.baseURL}/posts`
    );
  });

  test('TC11 - ApiClient removes trailing slashes from base URL', async ({ request }) => {
    const client = new ApiClient(request, 'https://example.com///');

    expect(client.baseURL).toBe('https://example.com');
    expect(client.buildUrl('/posts')).toBe('https://example.com/posts');
  });

});
