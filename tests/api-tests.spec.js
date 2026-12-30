
const { test, expect } = require('@playwright/test');

const baseUrl = 'https://jsonplaceholder.typicode.com';

test.describe('Day 15 - Playwright API Automation', () => {

  test('TC01 - GET All Posts', async ({ request }) => {
    const response = await request.get(`${baseUrl}/posts`);

    expect(response.status()).toBe(200);

    const data = await response.json();

    expect(Array.isArray(data)).toBeTruthy();
    expect(data.length).toBe(100);
  });

  test('TC02 - GET Single Post', async ({ request }) => {
    const response = await request.get(`${baseUrl}/posts/1`);

    expect(response.status()).toBe(200);

    const data = await response.json();

    expect(data.id).toBe(1);
    expect(data.userId).toBe(1);
    expect(typeof data.title).toBe('string');
  });

  test('TC03 - GET Posts by User ID', async ({ request }) => {
    const response = await request.get(`${baseUrl}/posts?userId=1`);

    expect(response.status()).toBe(200);

    const data = await response.json();

    expect(data.length).toBeGreaterThan(0);

    for (const post of data) {
      expect(post.userId).toBe(1);
    }
  });

  test('TC04 - POST Create New Post', async ({ request }) => {
    const response = await request.post(`${baseUrl}/posts`, {
      data: {
        title: 'Day 15 Playwright API Test',
        body: 'Creating a post using Playwright API automation',
        userId: 1
      }
    });

    expect(response.status()).toBe(201);

    const data = await response.json();

    expect(data.id).toBeTruthy();
    expect(data.title).toBe('Day 15 Playwright API Test');
    expect(data.userId).toBe(1);
  });

  test('TC05 - PUT Update Existing Post', async ({ request }) => {
    const response = await request.put(`${baseUrl}/posts/1`, {
      data: {
        id: 1,
        title: 'Updated by Playwright',
        body: 'Full post update using PUT',
        userId: 1
      }
    });

    expect(response.status()).toBe(200);

    const data = await response.json();

    expect(data.id).toBe(1);
    expect(data.title).toBe('Updated by Playwright');
  });

  test('TC06 - PATCH Update Post Title', async ({ request }) => {
    const response = await request.patch(`${baseUrl}/posts/1`, {
      data: {
        title: 'Patched by Playwright'
      }
    });

    expect(response.status()).toBe(200);

    const data = await response.json();

    expect(data.title).toBe('Patched by Playwright');
  });

  test('TC07 - DELETE Existing Post', async ({ request }) => {
    const response = await request.delete(`${baseUrl}/posts/1`);

    expect(response.status()).toBe(200);
  });

  test('TC08 - GET Non-Existing Post', async ({ request }) => {
    const response = await request.get(`${baseUrl}/posts/999999`);

    expect(response.status()).toBe(404);
  });

});
