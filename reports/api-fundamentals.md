
# Part 13 - API Testing Fundamentals

## Objective

Learn API testing fundamentals using Postman and JSONPlaceholder.
Practice sending HTTP requests, validating API responses, and writing
automated test assertions using JavaScript.

## API Used

**JSONPlaceholder**

Base URL: https://jsonplaceholder.typicode.com

## Topics Covered

- REST API fundamentals
- HTTP methods and status codes
- GET, POST, PUT, PATCH and DELETE requests
- Request headers and request bodies
- JSON response validation
- Positive and negative API testing
- JavaScript assertions in Postman

## Test Scenarios

| Test ID | Test Scenario | Method | Expected Status | Result |
|---|---|---|---|---|
| TC01 | Get all posts | GET | 200 | PASS |
| TC02 | Get single post | GET | 200 | PASS |
| TC03 | Filter posts by user | GET | 200 | PASS |
| TC04 | Create new post | POST | 201 | PASS |
| TC05 | Update existing post | PUT | 200 | PASS |
| TC06 | Partially update post | PATCH | 200 | PASS |
| TC07 | Delete post | DELETE | 200 | PASS |
| TC08 | Get non-existing post | GET | 404 | PASS |

## Test Execution Summary

- Total test scenarios: 8
- Passed: 8
- Failed: 0
- Pass rate: 100%

## Validation Performed

- Verified HTTP response status codes.
- Validated JSON response structures.
- Checked expected response property values.
- Verified filtered API responses.
- Validated POST request data.
- Tested PUT and PATCH update operations.
- Verified DELETE response.
- Tested handling of a non-existing resource.

## Tools and Technologies

- Postman
- JSONPlaceholder REST API
- JavaScript
- JSON
- Visual Studio Code
- GitHub

## Key Learnings

- Understanding REST API communication.
- Understanding the differences between HTTP methods.
- Working with JSON request and response bodies.
- Writing JavaScript assertions in Postman.
- Validating positive and negative API scenarios.
- Executing and reviewing Postman collections.

## Conclusion

Successfully completed Day 13 - API Testing Fundamentals.

Created and executed a Postman collection containing eight API
test scenarios covering the main HTTP methods.

All eight scenarios passed successfully.

This exercise established the foundation for more advanced
API testing and automation.

## Important Note

JSONPlaceholder is a fake REST API used for testing and prototyping.
POST, PUT, PATCH and DELETE operations simulate changes and do not
permanently modify the sample database.
