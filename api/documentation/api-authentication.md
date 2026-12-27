# API Authentication and Authorization Testing

## Overview

This document describes API authentication and authorization testing implemented with Playwright and JavaScript using the HTTPBin service.

The automated tests demonstrate Basic Authentication, Bearer Token Authentication, missing and invalid credentials, and HTTP 403 response validation.

## Tools and Technologies

- Playwright
- JavaScript
- Node.js
- HTTPBin API

## Authentication vs Authorization

**Authentication** verifies the identity of the client making a request.

**Authorization** determines whether the authenticated client has permission to access a resource.

## Authentication Types

### Basic Authentication

Basic Authentication sends a username and password in the HTTP Authorization header using Base64 encoding.

Example:

`Authorization: Basic <base64-encoded-credentials>`

Base64 is an encoding mechanism, not encryption. HTTPS is necessary to protect credentials during transmission.

### Bearer Token Authentication

Bearer Authentication sends a token in the Authorization header.

Example:

`Authorization: Bearer <token>`

The server validates the token before granting access.

## HTTP Status Codes

| Status Code | Meaning |
|---|---|
| 200 | OK – request successful |
| 401 | Unauthorized – authentication is missing or invalid |
| 403 | Forbidden – access is denied |

## Automated Test Scenarios

| Test Case | Description | Expected Status |
|---|---|---:|
| TC01 | Successful Basic Authentication | 200 |
| TC02 | Basic Authentication with Invalid Password | 401 |
| TC03 | Basic Authentication Without Credentials | 401 |
| TC04 | Successful Bearer Token Authentication | 200 |
| TC05 | Bearer Authentication Without Token | 401 |
| TC06 | Forbidden Access Returns 403 | 403 |

## Test Configuration

Authentication test data is stored separately in:

`api/test-data/auth-test-data.json`

Configuration is managed through:

`config/auth.config.js`

The configuration includes:

- HTTPBin base URL
- Demo Basic Authentication credentials
- Invalid password for negative testing
- Demo Bearer token
- Authentication endpoint definitions
- Expected HTTP status codes

Only demonstration credentials and tokens are used. No production credentials are included.

## Test Implementation

Automated tests are located in:

`tests/api/auth-tests.spec.js`

The tests use the shared Playwright API fixture and the configured authentication API client.

The implementation validates:

- Successful Basic Authentication responses
- Invalid Basic Authentication credentials
- Missing Basic Authentication credentials
- Successful Bearer Token Authentication
- Missing Bearer Token
- HTTP 403 Forbidden responses

Successful authentication responses are also checked for the expected authentication state and user or token values.

## Security Considerations

- Never commit real passwords or access tokens.
- Use HTTPS when transmitting credentials.
- Base64 encoding does not encrypt credentials.
- Use dedicated test credentials for demonstrations.
- A 401 response indicates an authentication problem, while 403 indicates denied access.
- The HTTPBin `/status/403` endpoint simulates a Forbidden response; it does not validate a real authorization or role-permission system.

## Test Execution

Run the authentication test suite using:

```bash
npx playwright test tests/api/auth-tests.spec.js --project=chromium
```

## Latest Verified Test Results

| Metric | Result |
|---|---:|
| Test cases | 6 |
| Passed | 6 |
| Failed | 0 |
| Browser project | Chromium |
| Result | 100% passed |

These results reflect the latest reported local execution.

## Limitations

HTTPBin is used as a demonstration service for authentication-related API scenarios.

The tests demonstrate request construction and response validation. They do not represent a complete production authentication system or a real role-based authorization implementation.

## Conclusion

This project demonstrates API authentication testing with Playwright, including Basic Authentication, Bearer Token Authentication, negative credential scenarios, and HTTP status validation.