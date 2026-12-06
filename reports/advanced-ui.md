
# Part 8 - Advanced Playwright UI Testing

## Objective

Practice advanced UI automation using Playwright.

## Application

SauceDemo
https://www.saucedemo.com/

## Technologies

- JavaScript
- Playwright
- Node.js
- Page Object Model

## Test File

tests/saucedemo-advanced-ui.spec.js

## Test Scenarios

| ID | Test Scenario | Expected Result |
|---|---|---|
| TC01 | Sort products Z-A | Products sorted descending |
| TC02 | Sort prices low-high | Prices sorted ascending |
| TC03 | Sort prices high-low | Prices sorted descending |
| TC04 | Add product to cart | Cart badge displays 1 |
| TC05 | Open shopping cart | Selected product displayed |
| TC06 | Remove product | Cart becomes empty |
| TC07 | Empty checkout form | First Name validation displayed |
| TC08 | Missing last name | Last Name validation displayed |
| TC09 | Complete checkout form | Checkout overview displayed |

## Concepts Practiced

- Dropdown selection
- Dynamic locators
- Cart interactions
- Form validation
- Assertions
- Page navigation
- Test isolation
- Reusable Page Objects

## Execution Commands

Run Day 8 tests:

npx playwright test tests/saucedemo-advanced-ui.spec.js

Run with visible browser:

npx playwright test tests/saucedemo-advanced-ui.spec.js --headed

Run all tests:

npx playwright test

## Results

Pending execution.

## Status

Implementation prepared.
Awaiting test execution and review.

