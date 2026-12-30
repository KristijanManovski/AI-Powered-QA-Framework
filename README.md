# AI-Powered QA Testing & Evaluation Framework

## Project Overview

This is a practical Quality Assurance engineering portfolio project demonstrating traditional software testing, JavaScript-based Playwright automation, REST API testing, AI-assisted testing, and LLM evaluation.

The framework combines manual QA practices, reusable automation components, structured test data, test documentation, and automated test execution.

It includes exercises using public demo applications and APIs, alongside fictional application scenarios for manual testing and AI evaluation.

## Project Objectives

- Organize and execute structured manual test scenarios.
- Develop reusable UI automation using Playwright and JavaScript.
- Perform REST API testing and response validation.
- Apply Page Object Model (POM) principles.
- Evaluate AI responses using predefined evaluation datasets and testing logic.
- Assess hallucinations, groundedness, accuracy, and response quality.
- Practice prompt injection and AI security testing concepts.
- Analyze defects and prepare QA documentation.
- Integrate automated tests into GitHub Actions CI/CD.

## Applications and Services Under Test

The framework uses different targets for different testing activities:

| Target | Purpose |
|---|---|
| SauceDemo | UI and browser automation |
| JSONPlaceholder | REST API testing |
| httpbin | HTTP request and response testing |
| ShopSmart | Fictional scenario for QA documentation and manual testing exercises |

ShopSmart is an educational fictional e-commerce scenario, not a deployed application.

## Technology Stack

| Technology | Purpose |
|---|---|
| JavaScript | Programming language |
| Node.js | Runtime environment |
| Playwright | UI and API automation |
| Postman | API testing resources |
| Promptfoo | LLM evaluation tooling |
| JSON | Test data and configuration |
| Git and GitHub | Version control and repository hosting |
| GitHub Actions | CI/CD |
| Visual Studio Code | Development environment |
| ChatGPT / Claude | AI-assisted QA activities |

## Testing Scope

### UI Testing

- Functional testing
- Login and authentication validation
- Positive and negative scenarios
- Inventory and product interactions
- Data-driven testing
- Page Object Model
- Cross-browser testing

### API Testing

- GET, POST, PUT, PATCH, and DELETE
- HTTP status code validation
- Request and response validation
- API authentication scenarios
- Positive and negative testing
- Reusable API client components

### AI-Assisted Testing and Evaluation

- LLM testing fundamentals
- Response accuracy and relevance
- Hallucination detection
- Groundedness evaluation
- Prompt injection testing
- Data disclosure and privacy testing concepts
- Robustness testing
- AI-assisted bug analysis
- AI-assisted test documentation

Some AI evaluation exercises use predefined mock responses and deterministic JavaScript logic. They should not be interpreted as evidence of live AI model integration.

## Project Structure

```text
.
├── .github/
│   └── workflows/
├── ai-evaluation/
├── ai-testing/
├── api/
│   ├── clients/
│   ├── documentation/
│   ├── playwright-api/
│   └── test-data/
├── api-tests/
├── bug-reports/
├── config/
├── docs/
├── pages/
├── portfolio/
├── reports/
├── test-cases/
├── tests/
│   ├── ai/
│   ├── ai-assisted/
│   ├── api/
│   ├── cross-browser/
│   ├── debugging/
│   ├── examples/
│   ├── fixtures/
│   ├── helpers/
│   ├── integration/
│   ├── test-data/
│   └── ui/
├── playwright.config.js
├── package.json
└── package-lock.json
```

## Running Tests

Install dependencies:

```bash
npm ci
```

Run the complete Playwright suite:

```bash
npm test
```

Run individual test areas:

```bash
npm run test:ui:chromium
npm run test:api
npm run test:ai
npm run test:integration
npm run test:cross-browser
```

Open the latest HTML report:

```bash
npm run report
```

## CI/CD

GitHub Actions is configured to run Playwright tests on pushes and pull requests targeting the `main` and `master` branches.

The workflow installs dependencies and Playwright browsers, executes the test suite, and uploads the HTML report as a workflow artifact.

## Reporting and Documentation

The repository includes QA documentation, test data, test cases, bug reports, and Playwright execution reporting.

Test results and metrics should always reflect actual execution. Historical results must be distinguished from the latest test run.

## Project Limitations

- SauceDemo, JSONPlaceholder, and httpbin are public demo/testing services.
- ShopSmart is a fictional educational scenario.
- Some AI evaluation exercises use predefined responses rather than live model integration.
- Test results depend on the target service and execution environment.

## Repository

[AI-Powered QA Framework on GitHub](https://github.com/KristijanManovski/AI-Powered-QA-Framework)
