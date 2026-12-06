
# Part 7 - Page Object Model (POM)

## Objective

Implement the Page Object Model design pattern
in the Playwright automation framework.

## Technologies

- JavaScript
- Playwright
- Node.js
- CommonJS

## Files Created

- pages/LoginPage.js
- pages/InventoryPage.js
- tests/pom-login.spec.js
- tests/pom-inventory.spec.js

## Page Objects

### LoginPage

Responsibilities:
- Navigate to login page
- Enter username
- Enter password
- Submit login form
- Access error messages

### InventoryPage

Responsibilities:
- Verify inventory page is loaded
- Count inventory items
- Read product names
- Sort products
- Open product details

## Test Scenarios

| ID | Scenario | Expected Result |
|---|---|---|
| POM01 | Successful login | Inventory page displayed |
| POM02 | Invalid login | Error displayed |
| POM03 | Locked out login | Locked out message displayed |
| POM04 | Product count | Six products displayed |
| POM05 | Sort A-Z | Products sorted alphabetically |
| POM06 | Product details | Details page displayed |

## POM Benefits

- Reusable page methods
- Centralized locators
- Reduced code duplication
- Easier maintenance
- Better test organization

## Execution

Run login tests:

npx playwright test tests/pom-login.spec.js

Run inventory tests:

npx playwright test tests/pom-inventory.spec.js

Run all tests:

npx playwright test

## Results

Pending execution.

## Status

Implementation prepared.
Awaiting execution and review.
