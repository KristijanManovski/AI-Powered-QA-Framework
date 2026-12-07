# Part 18 – UI/API Integration Testing

## Objective
Practice combining API validation and UI automation within a single Playwright test workflow.

## Tools
- Playwright
- JavaScript
- JSONPlaceholder API
- SauceDemo

## Test Scenario

**TC01 – API Validation Followed by UI Login**

1. Send a GET request to JSONPlaceholder `/posts/1`.
2. Verify HTTP status 200.
3. Validate the response ID and title.
4. Open SauceDemo.
5. Log in using the standard test account.
6. Verify that the Products page is displayed.
7. Verify that Sauce Labs Backpack is visible.

## Concepts Learned
- Playwright APIRequestContext
- API response validation
- UI automation
- Combining API and UI checks
- Reusing one Playwright test workflow

## Technical Limitation
JSONPlaceholder and SauceDemo are independent demo applications. This exercise demonstrates coordinated API and UI testing, not shared backend data integration.

## Conclusion
Day 18 demonstrates how API checks and browser-based UI validation can be coordinated in Playwright.
