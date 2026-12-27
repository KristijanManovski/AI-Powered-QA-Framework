# UI/API Integration Testing

## Overview

This document describes a combined UI and API testing workflow implemented with Playwright and JavaScript.

The test performs API response validation against JSONPlaceholder and then browser-based UI validation against SauceDemo within a single Playwright test.

## Tools and Technologies

- Playwright
- JavaScript
- JSONPlaceholder REST API
- SauceDemo
- Playwright APIRequestContext
- Playwright browser automation

## Test Implementation

Automated test file:

`tests/integration/ui-api-integration.spec.js`

The test uses the shared Playwright fixtures:

- `apiClient` for API requests
- `page` for browser-based UI automation

## Test Scenario

**TC01 – API Validation Followed by UI Login**

### Step 1 – API Validation

1. Send a GET request to JSONPlaceholder `/posts/1`.
2. Verify that the response status is `200`.
3. Parse the JSON response.
4. Verify that the returned post ID matches the expected ID.
5. Verify that the post title is not empty.

### Step 2 – UI Validation

1. Navigate to `https://www.saucedemo.com/`.
2. Enter the `standard_user` test username.
3. Enter the SauceDemo test password.
4. Click the Login button.
5. Verify that the Products page is displayed.
6. Verify that the Sauce Labs Backpack product is visible.

## Concepts Demonstrated

- Playwright APIRequestContext
- API response status validation
- JSON response validation
- Browser navigation and interaction
- UI element validation
- Shared API and browser fixtures
- Combining API and UI checks in one test workflow

## Test Execution

Run the integration test using:

```bash
npx playwright test tests/integration/ui-api-integration.spec.js --project=chromium
```

## Latest Verified Test Results

| Metric | Result |
|---|---:|
| Test cases | 1 |
| Passed | 1 |
| Failed | 0 |
| Browser project | Chromium |
| Result | Passed |

The test was previously executed locally and reported one passing test.

## Technical Limitations

JSONPlaceholder and SauceDemo are independent demonstration applications.

The API response is not connected to the SauceDemo application or its product data.

This test demonstrates a coordinated API and UI testing workflow within one Playwright test, not shared backend data integration.

## Conclusion

This project demonstrates how API validation and browser-based UI automation can be combined in a single Playwright test workflow.

It verifies API response data first and then validates the SauceDemo login and product page through browser automation.