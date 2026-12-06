
# Part 11 - Debugging and Flaky Tests

## Objective

Learn how to investigate Playwright test failures, capture browser errors, inspect HTTP responses, and identify potential flaky tests.

## Debugging Techniques

- Browser console error monitoring
- JavaScript page error monitoring
- HTTP response status monitoring
- Playwright test steps
- Automatic waiting and assertions
- Repeated test execution
- Trace Viewer investigation

## Test Files

- `tests/debugging/debugging-practice.spec.js`
- `tests/debugging/stability-check.spec.js`

## Test Scenarios

### Debugging Practice

| Test ID | Scenario |
|---|---|
| TC01 | Debug successful login flow |
| TC02 | Debug inventory product count |
| TC03 | Debug product sorting |

### Stability Checks

| Test ID | Scenario |
|---|---|
| TC01 | Inventory remains available after repeated sorting |
| TC02 | Inventory product names remain available |
| TC03 | Inventory remains loaded after sorting changes |

## Debugging Commands

Run tests in debug mode:

`npx playwright test tests/debugging --debug`

Run tests in UI mode:

`npx playwright test tests/debugging --ui`

Run tests with tracing:

`npx playwright test tests/debugging --trace on`

Repeat tests five times:

`npx playwright test tests/debugging/stability-check.spec.js --repeat-each=5 --workers=1`

Open a saved trace:

`npx playwright show-trace path/to/trace.zip`

## Results

- Total tests: Pending execution
- Passed: Pending execution
- Failed: Pending execution
- Flaky tests: Pending investigation

## Conclusion

Day 11 introduces practical Playwright debugging techniques and repeatable stability checks.

The goal is to identify the root cause of failures rather than simply increasing timeouts or relying on retries.
