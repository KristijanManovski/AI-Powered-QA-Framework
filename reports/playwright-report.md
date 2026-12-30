
# Day 4 - Advanced Playwright Automation

## Objective

Improve the existing Playwright automation framework by
implementing advanced locators, assertions, test hooks,
test organization, and test isolation.

## Application Under Test

SauceDemo
https://www.saucedemo.com/

## Test Automation Scope

Six automated UI test scenarios were implemented.

| Test ID | Scenario | Category |
|---|---|---|
| TC01 | Successful Login | Positive |
| TC02 | Invalid Password | Negative |
| TC03 | Empty Credentials | Validation |
| TC04 | Locked Out User | Negative |
| TC05 | Verify Product Inventory | Functional |
| TC06 | Sort Products A-Z | Functional |

## Playwright Concepts Implemented

- Advanced Locators
- getByRole()
- getByPlaceholder()
- getByTestId()
- locator()
- Advanced Assertions
- beforeAll()
- beforeEach()
- afterEach()
- afterAll()
- test.describe()
- Test Isolation
- Reusable Login Helper
- Playwright Codegen

## Project Structure

tests/
  helpers/
    login.js
  saucedemo-login.spec.js
  saucedemo-inventory.spec.js

## Execution Commands

Run all tests:

npm test

Run tests in headed mode:

npm run test:headed

Open Playwright UI:

npm run test:ui

Open HTML report:

npm run report

## Test Results

Execution status: Pending local verification.

Results will be documented only after actual
test execution and review.

## Key Learning Outcomes

Improved test organization, locator reliability,
reusable automation code, assertion quality,
and independent test execution.

