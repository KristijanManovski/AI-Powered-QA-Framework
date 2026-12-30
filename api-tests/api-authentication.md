
# Part 16 - API Authentication and Authorization Testing

## Objective

Learn and automate API authentication and authorization checks using Playwright.

## Tools Used

- Playwright
- JavaScript
- Node.js
- HTTPBin API
- VS Code

## Authentication vs Authorization

Authentication verifies who is making a request.

Authorization determines whether that authenticated user has permission to access a resource.

## Authentication Types

### Basic Authentication

Uses a username and password encoded in a Base64 Authorization header.

Base64 is encoding, not encryption. HTTPS is important when transmitting credentials.

### Bearer Token Authentication

Uses a token in the Authorization header:

Authorization: Bearer <token>

The token is used to identify or authorize the request.

## HTTP Status Codes

| Status | Meaning |
|---|---|
| 200 | OK |
| 401 | Unauthorized - authentication is missing or invalid |
| 403 | Forbidden - access is not permitted |

## Test Scenarios

| Test Case | Description | Expected Status |
|---|---|---:|
| TC01 | Successful Basic Authentication | 200 |
| TC02 | Invalid Basic Password | 401 |
| TC03 | Missing Basic Credentials | 401 |
| TC04 | Successful Bearer Authentication | 200 |
| TC05 | Missing Bearer Token | 401 |
| TC06 | Forbidden Response | 403 |

## Concepts Practiced

- Basic Authentication
- Bearer Token Authentication
- Authorization headers
- Base64 encoding
- Missing credentials testing
- Invalid credentials testing
- HTTP 401 and 403 validation
- Playwright API automation

## Security Notes

- Never commit real passwords or tokens.
- Use HTTPS when transmitting credentials.
- Base64 encoding does not encrypt credentials.
- Use dummy credentials for demonstrations.
- A 403 response is different from a 401 response.

## Conclusion

Day 16 introduces API authentication and authorization testing using Playwright.

Execution results are recorded in the Day 16 report.
