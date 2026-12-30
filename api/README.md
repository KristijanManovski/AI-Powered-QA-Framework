# API Testing & Automation

## Overview

This directory contains API testing resources, reusable API automation components, Postman collections, and supporting documentation built with JavaScript and Playwright.

The project demonstrates REST API testing, authentication and authorization validation, HTTP methods, response verification, reusable API clients, and UI/API integration testing.

## Technology Stack

- JavaScript
- Node.js
- Playwright APIRequestContext
- Postman
- JSONPlaceholder REST API
- HTTPBin API

## Project Structure

```text
api/
├── clients/
│   ├── ApiClient.js
│   └── README.md
├── documentation/
│   ├── advanced-postman.md
│   ├── api-authentication.md
│   ├── http-methods-and-status-codes.md
│   └── ui-api-integration.md
├── test-data/
│   ├── api-test-data.json
│   ├── auth-test-data.json
│   ├── playwright-api-test-data.json
│   └── test-data.json
├── advanced-postman.postman_collection.json
└── api-fundamentals.postman_collection.json
```

Automated Playwright tests are maintained separately:

```text
tests/
├── api/
│   ├── api-client.spec.js
│   ├── api-config.spec.js
│   ├── api-tests.spec.js
│   └── auth-tests.spec.js
├── integration/
│   └── ui-api-integration.spec.js
└── fixtures/
    ├── api.fixture.js
    └── index.js
```

## API Client

The project includes a reusable `ApiClient` class that wraps Playwright's `APIRequestContext`.

### Supported HTTP Methods

- GET
- POST
- PUT
- PATCH
- DELETE

### Features

- Centralized API base URL configuration.
- Endpoint URL normalization.
- Reusable HTTP request methods.
- Request options support.
- Constructor input validation.

## API Testing Coverage

### REST API Testing

- GET request validation.
- POST request validation.
- PUT request validation.
- PATCH request validation.
- DELETE request validation.
- HTTP status code verification.
- JSON response structure validation.
- Response data validation.
- Positive and negative scenarios.
- Non-existing resource validation.

### Authentication and Authorization

- Basic Authentication.
- Bearer Token Authentication.
- Invalid credentials.
- Missing credentials.
- HTTP 401 Unauthorized.
- HTTP 403 Forbidden.

### UI/API Integration

The integration test combines API requests with browser-based UI automation.

The workflow includes:

1. Send an API GET request.
2. Validate the response status and data.
3. Open the SauceDemo application.
4. Perform UI login.
5. Verify the Products page.
6. Verify product visibility.

JSONPlaceholder and SauceDemo are independent applications. The integration test demonstrates coordinated API and UI validation; it does not represent shared backend data.

## Postman Testing

The Postman collections demonstrate:

- HTTP methods and status codes.
- Collection variables.
- JavaScript assertions.
- Dynamic test data.
- Request chaining.
- Positive and negative scenarios.
- Response validation.

## Configuration

API configuration files:

- `config/api.config.js`
- `config/auth.config.js`

The JSONPlaceholder base URL can be overridden in PowerShell:

```powershell
$env:API_BASE_URL = "https://jsonplaceholder.typicode.com"
```

API test data is maintained in `api/test-data/`.

## Running API Tests

Run all API tests:

```powershell
npx playwright test tests/api --project=chromium
```

Run API Client tests:

```powershell
npx playwright test tests/api/api-client.spec.js --project=chromium
```

Run API configuration tests:

```powershell
npx playwright test tests/api/api-config.spec.js --project=chromium
```

Run authentication tests:

```powershell
npx playwright test tests/api/auth-tests.spec.js --project=chromium
```

Run UI/API integration tests:

```powershell
npx playwright test tests/integration/ui-api-integration.spec.js --project=chromium
```

## Latest Verified Results

The following results were verified during the latest documented checks:

| Metric | Result |
|---|---:|
| API tests discovered | 29 |
| API test files | 4 |
| Browser project | Chromium |
| UI/API integration test | 1 passed |

The API test count was verified using Playwright test discovery. The UI/API integration test was executed separately.

## Technical Limitations

### JSONPlaceholder

JSONPlaceholder is a demonstration REST API.

POST, PUT, PATCH, and DELETE operations simulate write behavior. Changes are not permanently persisted.

### HTTPBin

HTTPBin is used to demonstrate HTTP behavior and authentication scenarios with test credentials.

The authentication examples use dummy credentials and tokens, not production secrets.

### Test Environment

Test results depend on the availability and behavior of the external demonstration APIs.

## Documentation

Additional project documentation:

- [API Authentication](documentation/api-authentication.md)
- [HTTP Methods and Status Codes](documentation/http-methods-and-status-codes.md)
- [UI/API Integration](documentation/ui-api-integration.md)
- [Advanced Postman Testing](documentation/advanced-postman.md)
- [API Client](clients/README.md)
