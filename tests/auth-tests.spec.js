
const { test, expect } = require('@playwright/test');

const baseUrl = 'https://httpbin.org';

// Dummy credentials for public authentication testing only.
const username = 'qa-user';
const password = 'qa-password-123';
const bearerToken = 'day16-demo-token';

const basicAuthHeader =
  'Basic ' + Buffer.from(`${username}:${password}`).toString('base64');

test.describe('Day 16 - API Authentication and Authorization', () => {

  test('TC01 - Successful Basic Authentication', async ({ request }) => {
    const response = await request.get(
      `${baseUrl}/basic-auth/${username}/${password}`,
      {
        headers: {
          Authorization: basicAuthHeader
        }
      }
    );

    expect(response.status()).toBe(200);

    const data = await response.json();

    expect(data.authenticated).toBe(true);
    expect(data.user).toBe(username);
  });

  test('TC02 - Basic Authentication with Invalid Password', async ({ request }) => {
    const invalidPassword = 'wrong-password';

    const invalidHeader =
      'Basic ' + Buffer.from(`${username}:${invalidPassword}`).toString('base64');

    const response = await request.get(
      `${baseUrl}/basic-auth/${username}/${password}`,
      {
        headers: {
          Authorization: invalidHeader
        }
      }
    );

    expect(response.status()).toBe(401);
  });

  test('TC03 - Basic Authentication Without Credentials', async ({ request }) => {
    const response = await request.get(
      `${baseUrl}/basic-auth/${username}/${password}`
    );

    expect(response.status()).toBe(401);
  });

  test('TC04 - Successful Bearer Token Authentication', async ({ request }) => {
    const response = await request.get(`${baseUrl}/bearer`, {
      headers: {
        Authorization: `Bearer ${bearerToken}`
      }
    });

    expect(response.status()).toBe(200);

    const data = await response.json();

    expect(data.authenticated).toBe(true);
    expect(data.token).toBe(bearerToken);
  });

  test('TC05 - Bearer Authentication Without Token', async ({ request }) => {
    const response = await request.get(`${baseUrl}/bearer`);

    expect(response.status()).toBe(401);
  });

  test('TC06 - Forbidden Access Returns 403', async ({ request }) => {
    const response = await request.get(`${baseUrl}/status/403`);

    expect(response.status()).toBe(403);
  });

});
