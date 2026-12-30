# AI-Powered QA Framework – Test Strategy

## 1. Purpose

This document defines the quality assurance strategy for the AI-Powered QA Framework.

The objective is to demonstrate structured testing practices across UI automation, REST API testing, integration testing, cross-browser validation, and AI-assisted testing exercises.

The framework combines manual QA concepts, automated validation, reusable test components, test documentation, and continuous integration.

## 2. Project Scope

The framework covers the following testing areas:

### 2.1 Manual QA

ShopSmart is a fictional e-commerce scenario used to demonstrate manual testing documentation, test design techniques, and defect reporting.

### 2.2 UI Automation

SauceDemo is used as the target application for browser-based automated testing.

Coverage includes login validation, navigation, product interactions, checkout scenarios, and negative testing.

### 2.3 API Testing

JSONPlaceholder and httpbin are used as public test services.

Coverage includes HTTP methods, status codes, request and response validation, authentication scenarios, and error handling.

### 2.4 UI and API Integration

Integration tests demonstrate workflows that combine API validation with browser-based UI interactions.

### 2.5 Cross-Browser Testing

Selected UI scenarios are executed across Chromium, Firefox, and WebKit using Playwright projects.

### 2.6 AI-Assisted Testing

AI-related exercises cover prompt engineering, response evaluation, hallucination concepts, robustness, security, privacy, data leakage, and AI-assisted QA documentation.

Some exercises use predefined mock responses and deterministic JavaScript logic. They do not represent live AI model integration.

## 3. Testing Types

- Functional testing
- Positive and negative testing
- Boundary value analysis
- Regression testing
- Exploratory testing
- UI testing
- REST API testing
- Integration testing
- Cross-browser testing
- Authentication testing
- AI-assisted evaluation exercises

## 4. Test Design Techniques

The framework demonstrates the following techniques:

- Equivalence partitioning
- Boundary value analysis
- Decision table testing
- State transition testing
- Error guessing
- Exploratory testing
- Data-driven testing

## 5. Test Execution Approach

Testing activities follow this general workflow:

1. Review available requirements and project documentation.
2. Identify test conditions and scenarios.
3. Prepare test cases and test data.
4. Review AI-assisted test documentation where applicable.
5. Execute manual testing scenarios.
6. Automate selected UI and API scenarios with Playwright.
7. Execute integration and cross-browser tests.
8. Perform AI-assisted testing exercises.
9. Document defects and supporting evidence.
10. Review execution results and prepare reports.

## 6. Automation Architecture

The framework uses JavaScript and Playwright.

Reusable components include:

- API client and API configuration.
- Authentication configuration.
- Playwright fixtures.
- Reusable test helpers.
- Page objects.
- JSON-based test data.
- Playwright HTML reporting.

Automated tests are organized into dedicated directories for UI, API, AI, integration, cross-browser, and supporting test components.

## 7. Defect Management

Defects should include:

- Unique defect identifier.
- Clear title and description.
- Preconditions.
- Reproducible steps.
- Expected result.
- Actual result.
- Severity and priority.
- Supporting screenshots or other evidence when available.

### Severity

**Critical:** A major failure affecting essential functionality or data security.

**High:** A major feature is not functioning and no reasonable workaround exists.

**Medium:** A feature is partially malfunctioning, but a workaround is available.

**Low:** A minor UI, usability, or cosmetic issue.

### Priority

- P1 – Critical: Requires immediate investigation.
- P2 – High: Should be addressed as soon as possible.
- P3 – Medium: Should be addressed in a planned development cycle.
- P4 – Low: Can be addressed when resources permit.

## 8. Entry Criteria

- Relevant requirements or test objectives are available.
- Test scenarios are identified.
- Required dependencies are installed.
- Test environment and public demo services are accessible.
- Required test data is available.

## 9. Exit Criteria

- Planned test scenarios have been executed.
- Results are documented.
- Critical failures are reported.
- Important failures are investigated.
- Relevant reports and evidence are available.
- Known limitations are documented.
- A test summary is prepared.

## 10. Test Environment and Tools

| Component | Technology |
|---|---|
| Operating System | Windows 10/11 |
| Programming Language | JavaScript |
| Runtime | Node.js |
| Test Automation | Playwright |
| API Testing | Playwright API testing and Postman |
| AI Testing Exercises | Promptfoo and JavaScript-based evaluation |
| Browsers | Chromium, Firefox, WebKit |
| Version Control | Git and GitHub |
| CI/CD | GitHub Actions |
| Reporting | Playwright HTML Reporter |

## 11. CI/CD Strategy

GitHub Actions is configured to execute the Playwright test suite on pushes and pull requests targeting the configured main branches.

The workflow:

1. Checks out the repository.
2. Sets up Node.js.
3. Installs dependencies using `npm ci`.
4. Installs Playwright browsers.
5. Executes the Playwright test suite.
6. Uploads test reports and execution artifacts.

Manual workflow execution is also supported.

## 12. Quality Principles

- Every test must have a clear objective.
- Expected results must be defined.
- Automated tests must contain meaningful assertions.
- Test data should be reusable and maintainable.
- AI-generated test cases must be reviewed by a human.
- Mock-based AI exercises must be clearly distinguished from live model testing.
- Defects must include reproducible steps and supporting evidence where possible.
- Reports must reflect actual execution results.
- Known limitations must be documented transparently.