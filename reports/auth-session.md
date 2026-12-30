
# Part 9 - Authentication, Sessions and Authorization

## Objective

Test authentication, logout functionality,
session behavior, and protected page access.

## Application

SauceDemo
https://www.saucedemo.com/

## Technologies

- JavaScript
- Playwright
- Node.js
- Page Object Model

## Files Created

- tests/helpers/auth.js
- tests/saucedemo-auth-session.spec.js

## Test Scenarios

| ID | Test Scenario | Expected Result |
|---|---|---|
| TC01 | Successful authentication | Inventory displayed |
| TC02 | Logout | Login page displayed |
| TC03 | Access inventory without login | Redirect to login |
| TC04 | Login page after logout | Login fields displayed |
| TC05 | Browser back after logout | Protected inventory not restored |
| TC06 | Refresh authenticated inventory | Inventory remains accessible |

## Concepts Practiced

- Authentication
- Authorization
- Session handling
- Logout
- Protected routes
- Browser navigation
- Page reload
- Reusable authentication helpers

## Execution

Run Day 9 tests:

npx playwright test tests/saucedemo-auth-session.spec.js

Run with visible browser:

npx playwright test tests/saucedemo-auth-session.spec.js --headed

Run all tests:

npx playwright test

## Results

Pending execution.

## Limitations

SauceDemo is a demo application.
These tests demonstrate basic session behavior
and do not constitute a complete security assessment.

## Status

Implementation prepared.
Awaiting test execution and review.
