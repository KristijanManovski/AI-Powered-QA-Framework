
# Part 6 - AI-Assisted Test Automation

## Objective

Practice using AI to improve Playwright automation,
review existing tests, and analyze test failures.

## Technologies

- JavaScript
- Playwright
- Node.js
- GitHub
- AI-assisted code review

## Files Created

- tests/saucedemo-ai-assisted.spec.js
- tests/ai-assisted/login-ai-review.md
- reports/day-06-ai-assisted-automation.md

## Test Scenarios

| ID | Test Scenario | Expected Result |
|---|---|---|
| TC01 | Successful login | Inventory page displayed |
| TC02 | Invalid login | Error message displayed |
| TC03 | Inventory validation | Six products displayed |
| TC04 | Product sorting A-Z | Products sorted alphabetically |
| TC05 | Product details navigation | Product details page displayed |

## AI-Assisted Activities

- Reviewed existing automation
- Identified reusable test helpers
- Improved test assertions
- Reviewed locator strategies
- Analyzed potential test failures

## Human Verification

All AI-generated suggestions must be manually
reviewed and validated through test execution.

## Execution Commands

List tests:

npx playwright test --list

Run Day 6 tests:

npx playwright test tests/saucedemo-ai-assisted.spec.js

Run with browser visible:

npx playwright test tests/saucedemo-ai-assisted.spec.js --headed

Open HTML report:

npx playwright show-report

## Results

Pending execution.

## Final Status

Not completed - awaiting execution and review.

