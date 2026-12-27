# HTTP Methods and Status Codes

## Overview

This document explains HTTP methods, status codes, API request and response components, and testing techniques demonstrated in the Playwright API automation project.

The project uses JSONPlaceholder as a practice REST API to demonstrate common CRUD operations and response validation.

## What Is API Testing?

API testing verifies that an application's API behaves as expected by sending requests and validating the responses.

It helps verify:

- HTTP status codes
- Response body and JSON properties
- Data types and values
- Request and response behavior
- Positive and negative scenarios

## HTTP Methods

| Method | Purpose | Example |
|---|---|---|
| GET | Retrieve resources | `GET /posts/1` |
| POST | Submit data to create a resource | `POST /posts` |
| PUT | Replace a resource representation | `PUT /posts/1` |
| PATCH | Partially update a resource | `PATCH /posts/1` |
| DELETE | Request resource deletion | `DELETE /posts/1` |

## HTTP Status Codes

| Status Code | Meaning |
|---|---|
| 200 | OK – request completed successfully |
| 201 | Created – resource creation acknowledged |
| 204 | No Content – successful response without a response body |
| 400 | Bad Request – invalid request |
| 401 | Unauthorized – missing or invalid authentication |
| 403 | Forbidden – access denied |
| 404 | Not Found – requested resource does not exist |
| 500 | Internal Server Error – server encountered an error |

## API Request Components

An API request can contain:

- **HTTP method:** Defines the requested operation.
- **Endpoint URL:** Identifies the resource.
- **Headers:** Provide additional request information.
- **Query parameters:** Filter or modify the requested data.
- **Request body:** Contains data sent to the API.

## API Response Components

An API response can contain:

- **Status code:** Indicates the result of the request.
- **Response headers:** Provide metadata about the response.
- **Response body:** Contains returned data, when available.
- **Response time:** Measures how long the request takes.

## PUT vs PATCH

**PUT** sends a complete resource representation for replacement.

**PATCH** sends only the fields that should be modified.

In this project:

- PUT sends the updated post data.
- PATCH sends only the updated post title.

## Automated Testing Implementation

The main Playwright API test file is:

`tests/api/api-tests.spec.js`

API configuration is maintained in:

`config/api.config.js`

Test data and expected status codes are stored in:

`api/test-data/playwright-api-test-data.json`

The API base URL defaults to:

`https://jsonplaceholder.typicode.com`

It can also be overridden using the `API_BASE_URL` environment variable.

## Automated Test Scenarios

| Test Case | Description | Expected Status |
|---|---|---:|
| TC01 | GET All Posts | 200 |
| TC02 | GET Single Post | 200 |
| TC03 | GET Posts by User ID | 200 |
| TC04 | POST Create New Post | 201 |
| TC05 | PUT Update Existing Post | 200 |
| TC06 | PATCH Update Post Title | 200 |
| TC07 | DELETE Existing Post | 200 |
| TC08 | GET Non-Existing Post | 404 |

The automated tests validate response status codes and relevant JSON properties, including resource IDs, user IDs, titles, arrays, and data types.

## Test Execution

Run the API test file using:

```bash
npx playwright test tests/api/api-tests.spec.js --project=chromium
```

## Testing Limitations

JSONPlaceholder is a public fake REST API designed for testing and demonstrations.

POST, PUT, PATCH, and DELETE requests simulate write operations. They return responses that allow API behavior to be tested, but changes are not permanently saved to the service.

Therefore, these tests validate request construction and response behavior rather than persistent database changes.

## Conclusion

This project demonstrates the five main HTTP methods through Playwright API automation.

It also covers response validation, HTTP status codes, positive and negative testing, and the differences between PUT and PATCH.