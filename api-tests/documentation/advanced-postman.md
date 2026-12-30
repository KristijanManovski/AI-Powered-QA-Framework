
# Part 14 - Advanced Postman Testing

## Objective

Practice advanced API testing techniques using Postman, JavaScript assertions, collection variables, dynamic data, request chaining, and negative testing.

## Tools Used

- Postman
- JSONPlaceholder REST API
- JavaScript
- VS Code

## Test Scenarios

| Test Case | Description | Expected Status | Result |
|---|---|---|---|
| TC01 | GET Post and Save ID | 200 | PASS |
| TC02 | GET Comments Using Saved Post ID | 200 | PASS |
| TC03 | POST Create Dynamic Post | 201 | PASS |
| TC04 | GET Non-Existing Post | 404 | PASS |
| TC05 | GET Posts Filtered by User ID | 200 | PASS |

## Concepts Practiced

### 1. Collection Variables

Used collection variables to store reusable values:

- baseUrl
- postId
- dynamicTitle

### 2. JavaScript Assertions

Used pm.test(), pm.expect(), and pm.response to validate API responses.

### 3. Request Chaining

Saved the post ID from TC01 and reused it in TC02.

### 4. Dynamic Test Data

Generated a unique post title using JavaScript Date.now().

### 5. Negative Testing

Verified that a non-existing post returns HTTP 404.

### 6. Response Validation

Validated:

- HTTP status codes
- JSON response structure
- Data types
- Response values
- Returned array contents

## Execution Summary

| Metric | Result |
|---|---:|
| Total Requests | 5 |
| Passed | 5 |
| Failed | 0 |
| Pass Rate | 100% |

## Conclusion

Successfully completed Day 14 Advanced Postman Testing.

All five API requests passed. Practiced collection variables, JavaScript assertions, dynamic data generation, request chaining, and negative testing.

Note: JSONPlaceholder is a fake REST API. POST operations simulate resource creation and do not permanently persist data.
