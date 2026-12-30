const { test: base, expect } = require('@playwright/test');
const { ApiClient } = require('../../api/clients/ApiClient');
const { config } = require('../../config/api.config');
const { authConfig } = require('../../config/auth.config');

const test = base.extend({
  apiClient: async ({ request }, use) => {
    const client = new ApiClient(request, config.baseURL);

    await use(client);
  },

  authApiClient: async ({ request }, use) => {
    const client = new ApiClient(request, authConfig.baseURL);

    await use(client);
  }
});

module.exports = { test, expect };
