# API Testing

## Overview

This directory contains documentation for the API testing components of the AI-Powered QA Framework.

The API testing implementation is organized across the following directories:

- `api/clients/` - Reusable API client implementation.
- `api/test-data/` - API test data and configuration data.
- `tests/api/` - Automated API test suites.
- `tests/fixtures/` - Reusable Playwright API fixtures.
- `config/` - API and authentication configuration.

## Testing Coverage

The automated API tests cover:

- HTTP methods: GET, POST, PUT, PATCH, DELETE.
- HTTP status code validation.
- Request and response validation.
- Positive and negative scenarios.
- Authentication testing.
- API client functionality.
- Error handling and data validation.

## Technologies

- JavaScript
- Playwright
- REST API
- JSON

## Test Execution

Run API tests using:

```bash
npm run test:api
```

## Current Status

API testing is implemented and automated test execution is available through the project's npm scripts.

The current API test implementation uses JSONPlaceholder and httpbin endpoints for testing purposes.