class ApiClient {
  constructor(request, baseURL) {
    if (!request) {
      throw new Error('Playwright APIRequestContext is required.');
    }

    if (!baseURL || typeof baseURL !== 'string') {
      throw new Error('A valid API baseURL is required.');
    }

    this.request = request;
    this.baseURL = baseURL.replace(/\/+$/, '');
  }

  buildUrl(path) {
    if (!path || typeof path !== 'string') {
      throw new Error('API endpoint path must be a non-empty string.');
    }

    const normalizedPath = path.startsWith('/') ? path : `/${path}`;

    return `${this.baseURL}${normalizedPath}`;
  }

  async get(path, options = {}) {
    return this.request.get(this.buildUrl(path), options);
  }

  async post(path, options = {}) {
    return this.request.post(this.buildUrl(path), options);
  }

  async put(path, options = {}) {
    return this.request.put(this.buildUrl(path), options);
  }

  async patch(path, options = {}) {
    return this.request.patch(this.buildUrl(path), options);
  }

  async delete(path, options = {}) {
    return this.request.delete(this.buildUrl(path), options);
  }
}

module.exports = { ApiClient };
