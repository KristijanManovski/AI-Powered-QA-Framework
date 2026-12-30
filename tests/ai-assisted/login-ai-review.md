
# Part 6 - AI-Assisted Login Test Review

## Objective

Use AI to review existing Playwright login automation
and identify opportunities to improve test quality.

## Application

SauceDemo

https://www.saucedemo.com/

## Existing Automation

File:
tests/saucedemo-login.spec.js

## AI Review Tasks

### 1. Code Quality

Ask AI to review:
- Code readability
- Duplicate code
- Naming conventions
- Test structure

### 2. Reusability

Review the login helper:

tests/helpers/login.js

Check whether the helper:
- Accepts dynamic usernames
- Accepts dynamic passwords
- Can be reused across multiple test files

### 3. Assertions

Ask AI to review:
- URL assertions
- Error message assertions
- Element visibility assertions
- Product count assertions

### 4. Debugging

Provide AI with a failed Playwright test report.

Ask AI to:
- Identify the likely root cause
- Explain the failure
- Suggest a correction
- Avoid changing unrelated code

### 5. Human Verification

AI suggestions must be manually reviewed.

Do not accept generated code without checking:
- Locator correctness
- Expected application behavior
- Test independence
- Actual test execution

## Conclusion

AI can accelerate test reviews and debugging,
but the QA engineer remains responsible for
validating the final automation code.

## Review Status

Pending manual review.

