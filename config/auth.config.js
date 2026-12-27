const authTestData = require('../api/test-data/auth-test-data.json');

const authConfig = {
  baseURL: authTestData.baseUrl,

  endpoints: {
    basicAuth: (username, password) =>
      authTestData.endpoints.basicAuth
        .replace('{username}', encodeURIComponent(username))
        .replace('{password}', encodeURIComponent(password)),

    bearer: authTestData.endpoints.bearer,
    forbidden: authTestData.endpoints.forbidden
  },

  credentials: authTestData.basicAuthentication,
  bearer: authTestData.bearerAuthentication,
  expectedStatusCodes: authTestData.expectedStatusCodes
};

module.exports = { authConfig };
