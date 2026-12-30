# Part 13 - HTTP Methods and Status Codes

## What is API Testing?

API testing verifies that an application's API works correctly
by sending requests and validating responses.

## HTTP Methods

| Method | Purpose | Example |
|---|---|---|
| GET | Retrieve data | GET /posts/1 |
| POST | Create data | POST /posts |
| PUT | Replace a resource | PUT /posts/1 |
| PATCH | Partially update data | PATCH /posts/1 |
| DELETE | Delete a resource | DELETE /posts/1 |

## HTTP Status Codes

| Status Code | Meaning |
|---|---|
| 200 | OK |
| 201 | Created |
| 204 | No Content |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 500 | Internal Server Error |

## API Request Components

- HTTP method
- Endpoint URL
- Headers
- Query parameters
- Request body

## API Response Components

- Status code
- Response headers
- Response body
- Response time

## Testing Techniques

- Validate HTTP status codes.
- Validate JSON response properties.
- Validate response values.
- Validate response data types.
- Test valid and invalid requests.
- Verify expected error responses.

## PUT vs PATCH

PUT replaces a resource representation.

PATCH applies partial modifications to a resource.

## Practice API

JSONPlaceholder:
https://jsonplaceholder.typicode.com

Note: JSONPlaceholder simulates write operations.
Changes made through POST, PUT, PATCH and DELETE
are not permanently saved.

