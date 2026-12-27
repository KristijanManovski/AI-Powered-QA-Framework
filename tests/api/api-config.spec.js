const { test, expect } = require('@playwright/test');
const { config } = require('../../config/api.config');

test.describe('API Configuration Tests', () => {

  test('TC01 - API base URL is configured', async () => {
    expect(config.baseURL).toBeTruthy();
    expect(config.baseURL).toMatch(/^https?:\/\//);
  });

  test('TC02 - Posts endpoint is configured', async () => {
    expect(config.endpoints.posts).toBe('/posts');
  });

  test('TC03 - Single post endpoint generates the correct path', async () => {
    expect(config.endpoints.singlePost(1)).toBe('/posts/1');
  });

  test('TC04 - User posts endpoint generates the correct path', async () => {
    expect(config.endpoints.userPosts(5)).toBe('/posts?userId=5');
  });

});
