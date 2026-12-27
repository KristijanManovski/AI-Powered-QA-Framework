# Advanced Postman Testing

## Overview

This project demonstrates advanced API testing techniques using Postman, JavaScript assertions, collection variables, dynamic test data, request chaining, and negative testing.

The exercises use the JSONPlaceholder demonstration REST API.

## Objective

Practice and demonstrate:

- Collection variables.
- JavaScript test scripts.
- Dynamic test data generation.
- Request chaining.
- Positive and negative API testing.
- HTTP status code validation.
- JSON response validation.

## Tools and Technologies

- Postman
- JSONPlaceholder REST API
- JavaScript
- Visual Studio Code

## Postman Collection

Collection file:

`api/advanced-postman.postman_collection.json`

Collection name:

`Day 14 - Advanced Postman Testing`

The collection contains five requests with associated pre-request and test scripts.

## Test Scenarios

| Test Case | Description | Expected Status |
|---|---|---:|
| TC01 | GET Post and Save ID | 200 |
| TC02 | GET Comments Using Saved Post ID | 200 |
| TC03 | POST Create Dynamic Post | 201 |
| TC04 | GET Non-Existing Post | 404 |
| TC05 | GET Posts Filtered by User ID | 200 |

## Testing Concepts

### 1. Collection Variables

The collection uses the following variables:

- `baseUrl` – API base URL.
- `postId` – stores the retrieved post ID.
- `dynamicTitle` – stores the generated title for the POST request.

### 2. JavaScript Assertions

Postman test scripts use:

- `pm.test()`
- `pm.expect()`
- `pm.response`
- `pm.collectionVariables`

These methods validate response status codes, JSON properties, data types, and response values.

### 3. Request Chaining

TC01 retrieves a post and saves its ID in a collection variable.

TC02 reuses the saved ID to retrieve comments associated with that post.

### 4. Dynamic Test Data

TC03 generates a unique post title using JavaScript `Date.now()`.

The generated value is stored in the `dynamicTitle` collection variable and reused in the POST request body.

### 5. Negative Testing

TC04 requests a non-existing post and verifies the expected HTTP 404 response.

### 6. Response Validation

The collection validates:

- HTTP status codes.
- JSON response structure.
- Required response properties.
- Data types.
- Returned resource IDs.
- Comment-to-post relationships.
- Filtered response data.

## Collection Variables

| Variable | Purpose |
|---|---|
| `baseUrl` | Stores the API base URL |
| `postId` | Stores the retrieved post ID |
| `dynamicTitle` | Stores the generated post title |

## Execution Results

The original project execution record documented the following results:

| Metric | Recorded Result |
|---|---:|
| Total requests | 5 |
| Passed | 5 |
| Failed | 0 |
| Pass rate | 100% |

These are previously recorded execution results, not a new execution performed during this documentation review.

## Limitations

JSONPlaceholder is a fake REST API intended for demonstration and testing.

POST operations simulate resource creation. The returned response may contain a generated resource ID, but the created resource is not permanently persisted.

## Conclusion

This exercise demonstrates practical API testing techniques using Postman and JavaScript.

The collection covers HTTP request validation, collection variables, request chaining, dynamic data generation, response assertions, and negative testing.
