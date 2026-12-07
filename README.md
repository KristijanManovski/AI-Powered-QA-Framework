# AI-Powered QA Testing & Evaluation Framework

## Project Overview

The AI-Powered QA Testing & Evaluation Framework is a practical Quality Assurance engineering portfolio project demonstrating traditional software testing, test automation, API testing, and AI-assisted testing techniques.

The project combines manual testing documentation, automated testing with Playwright, REST API testing, and AI testing exercises to demonstrate a structured approach to software quality assurance.

It uses multiple testing environments and public demo services, each serving a specific testing purpose.

## Project Objectives

- Perform structured manual testing and test case development.
- Create and review test scenarios using AI assistance.
- Develop automated end-to-end tests using Playwright.
- Perform REST API testing using Postman and Playwright.
- Validate authentication-related API responses.
- Evaluate AI-generated responses using LLM testing techniques.
- Identify hallucinations and inaccurate AI responses.
- Explore prompt injection and AI security testing.
- Perform AI-assisted bug analysis and test documentation.
- Integrate automated tests into GitHub Actions CI/CD.
- Build a structured and professional QA portfolio.

## Applications Under Test

This project uses two separate application environments for different testing activities.

### 1. ShopSmart – Manual Testing

ShopSmart is a fictional SaaS e-commerce platform created for educational and portfolio purposes.

It serves as the application concept for manual QA documentation, test case development, and testing scenario design.

**Planned application functionality:**
- User registration and authentication.
- Product catalog and search.
- Shopping cart management.
- Checkout and order placement.
- Order management.
- Customer support functionality.

**Testing activities:**
- Manual test case development.
- Functional test scenarios.
- Positive and negative testing.
- Boundary value analysis.
- Exploratory testing documentation.
- Bug reporting and defect documentation.
- Requirements-based test design.

**Important:** ShopSmart is a fictional application. Its test cases and documentation demonstrate manual testing techniques; they do not represent execution against a live ShopSmart website.

### 2. SauceDemo – Playwright Automation

[SauceDemo](https://www.saucedemo.com/) is a publicly available demo e-commerce application used for automated UI testing.

It serves as the primary application for Playwright browser automation exercises.

**Testing activities:**
- Login and authentication scenarios.
- Product and inventory validation.
- Shopping cart functionality.
- Checkout workflows.
- Positive and negative UI scenarios.
- Form and page interaction validation.
- Cross-browser testing.
- Automated regression testing.

Playwright tests are executed against the actual SauceDemo demo application.

## API Testing Environments

### JSONPlaceholder

A public REST API used for API testing exercises.

Testing activities include:
- GET requests.
- POST requests.
- PUT requests.
- PATCH requests.
- DELETE requests.
- HTTP status code validation.
- Request and response validation.
- API data handling.

**Note:** JSONPlaceholder simulates write operations; changes are not permanently stored.

### httpbin

A public HTTP testing service used for authentication-related testing.

Testing activities include:
- Basic authentication scenarios.
- Bearer token header validation.
- Missing and invalid authentication scenarios.
- HTTP response status validation.

## Technology Stack

| Technology | Purpose |
|---|---|
| JavaScript | Programming language |
| Node.js | JavaScript runtime |
| Playwright | UI and API automation |
| Postman | Manual API testing |
| Promptfoo | LLM evaluation exercises |
| GitHub | Version control and project hosting |
| GitHub Actions | CI/CD automation |
| Visual Studio Code | Development environment |
| ChatGPT | AI-assisted QA activities |

## Testing Scope

### Traditional Software Testing

- Functional testing.
- Regression testing.
- Negative testing.
- Boundary value analysis.
- Exploratory testing.
- Manual test case development.
- UI testing.
- API testing.
- Authentication testing.
- Cross-browser testing.

### Test Automation

- Playwright automation.
- Page interaction validation.
- Automated assertions.
- Data-driven testing.
- Test organization and reusable scripts.
- Automated test execution.
- GitHub Actions integration.

### AI Quality Assurance

- LLM testing fundamentals.
- Prompt engineering.
- Response accuracy evaluation.
- Hallucination detection.
- Groundedness evaluation.
- Prompt injection testing.
- Data leakage testing.
- Privacy testing.
- Robustness testing.
- AI-assisted bug analysis.
- AI-assisted test documentation.

**AI testing limitation:** Several AI testing exercises use predefined datasets, mock responses, and deterministic JavaScript logic. They demonstrate AI testing techniques but do not represent integration with or testing against a live AI model.

## Project Deliverables

- Manual QA test cases and documentation for ShopSmart.
- Playwright automated test suites for SauceDemo.
- REST API testing collections and automation.
- Authentication testing scenarios.
- AI evaluation datasets.
- AI security testing exercises.
- AI-assisted bug analysis documentation.
- AI-assisted test documentation.
- Automated CI/CD workflow.
- Test execution reports.
- QA portfolio documentation.

## Testing Approach

The framework follows a structured testing approach:

1. Define testing objectives and requirements.
2. Create test scenarios and test data.
3. Perform manual testing documentation.
4. Develop automated tests using Playwright.
5. Validate API behavior and responses.
6. Execute AI evaluation and security exercises.
7. Review test results and failures.
8. Document findings and limitations.
9. Integrate supported automated tests into CI/CD.

## Important Project Limitations

- ShopSmart is a fictional application used for manual testing documentation.
- SauceDemo is a separate public demo application used for Playwright automation.
- JSONPlaceholder and httpbin are independent public testing services.
- Some AI testing exercises use predefined mock responses and deterministic JavaScript logic.
- No live AI model integration is performed in those simulated exercises.
- The project demonstrates practical QA skills and learning exercises rather than a production testing environment.

## Project Goals

- Demonstrate practical Manual QA knowledge.
- Build Playwright automation experience.
- Develop API testing skills.
- Explore AI-assisted testing and evaluation.
- Practice test documentation and reporting.
- Demonstrate basic CI/CD integration.
- Build a professional QA engineering portfolio.

## Repository

[AI-Powered QA Framework – GitHub](https://github.com/KristijanManovski/AI-Powered-QA-Framework)
