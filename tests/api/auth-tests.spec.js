const { test, expect } = require('../fixtures');
const { authConfig } = require('../../config/auth.config');

const {
  credentials,
  bearer,
  endpoints,
  expectedStatusCodes
} = authConfig;

const basicAuthHeader =
  'Basic ' + Buffer.from(
    `${credentials.username}:${credentials.password}`
  ).toString('base64');

test.describe('Day 16 - API Authentication and Authorization', () => {

  test('TC01 - Successful Basic Authentication', async ({ authApiClient }) => {
    const response = await authApiClient.get(
      endpoints.basicAuth(credentials.username, credentials.password),
      {
        headers: {
          Authorization: basicAuthHeader
        }
      }
    );

    expect(response.status()).toBe(expectedStatusCodes.SUCCESS);

    const data = await response.json();

    expect(data.authenticated).toBe(true);
    expect(data.user).toBe(credentials.username);
  });

  test('TC02 - Basic Authentication with Invalid Password', async ({ authApiClient }) => {
    const invalidHeader =
      'Basic ' + Buffer.from(
        `${credentials.username}:${credentials.invalidPassword}`
      ).toString('base64');

    const response = await authApiClient.get(
      endpoints.basicAuth(credentials.username, credentials.password),
      {
        headers: {
          Authorization: invalidHeader
        }
      }
    );

    expect(response.status()).toBe(expectedStatusCodes.UNAUTHORIZED);
  });

  test('TC03 - Basic Authentication Without Credentials', async ({ authApiClient }) => {
    const response = await authApiClient.get(
      endpoints.basicAuth(credentials.username, credentials.password)
    );

    expect(response.status()).toBe(expectedStatusCodes.UNAUTHORIZED);
  });

  test('TC04 - Successful Bearer Token Authentication', async ({ authApiClient }) => {
    const response = await authApiClient.get(endpoints.bearer, {
      headers: {
        Authorization: `Bearer ${bearer.demoToken}`
      }
    });

    expect(response.status()).toBe(expectedStatusCodes.SUCCESS);

    const data = await response.json();

    expect(data.authenticated).toBe(true);
    expect(data.token).toBe(bearer.demoToken);
  });

  test('TC05 - Bearer Authentication Without Token', async ({ authApiClient }) => {
    const response = await authApiClient.get(endpoints.bearer);

    expect(response.status()).toBe(expectedStatusCodes.UNAUTHORIZED);
  });

  test('TC06 - Forbidden Access Returns 403', async ({ authApiClient }) => {
    const response = await authApiClient.get(endpoints.forbidden);

    expect(response.status()).toBe(expectedStatusCodes.FORBIDDEN);
  });

});
