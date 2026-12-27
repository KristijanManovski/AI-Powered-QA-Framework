# API Client

## Overview

The project includes a reusable JavaScript API client built on Playwright's `APIRequestContext`.

The `ApiClient` class centralizes HTTP request handling and provides reusable methods for communicating with REST API endpoints.

## Technology

- JavaScript
- Node.js
- Playwright APIRequestContext

## Supported HTTP Methods

The API client supports:

- GET
- POST
- PUT
- PATCH
- DELETE

Each method accepts an endpoint path and optional request configuration.

## Implementation Features

- Reusable API request methods.
- Centralized base URL handling.
- Automatic removal of trailing slashes from the base URL.
- Endpoint path normalization.
- Request options support.
- Constructor validation.
- Endpoint path validation.

## Configuration

API configuration is maintained in:

- `config/api.config.js`
- Environment variable: `API_BASE_URL`

Default API: JSONPlaceholder.

The base URL can be overridden in PowerShell:

```powershell
$env:API_BASE_URL = "https://jsonplaceholder.typicode.com"
```

## Test Data

API Client test data is maintained in:

`api/test-data/playwright-api-test-data.json`

The test data includes resource IDs, request payloads, and expected HTTP status codes.

## Playwright Fixtures

Reusable API fixtures are located in:

- `tests/fixtures/api.fixture.js`
- `tests/fixtures/index.js`

## Automated Tests

Main test file:

`tests/api/api-client.spec.js`

The tests cover:

- HTTP method execution.
- API response validation.
- Constructor input validation.
- Base URL handling.
- Endpoint URL normalization.

## Running Tests

Run API Client tests:

```powershell
npx playwright test tests/api/api-client.spec.js --project=chromium
```

Run all API tests:

```powershell
npx playwright test tests/api --project=chromium
```

## Latest Verified Test Discovery

| Metric | Result |
|---|---:|
| API Client tests discovered | 11 |
| Test files | 1 |
| Browser project | Chromium |

The count was verified using Playwright test discovery.

## Technical Limitations

JSONPlaceholder is a demonstration REST API.

POST, PUT, PATCH, and DELETE operations simulate write behavior. Changes are not permanently persisted.
