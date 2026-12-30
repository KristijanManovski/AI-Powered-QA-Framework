# AI Testing

## 1. Project Overview

This directory contains AI and Large Language Model (LLM) testing exercises, supporting documentation, predefined test data, and evaluation examples.

The project demonstrates QA approaches for evaluating AI-assisted functionality, response quality, security, privacy, and reliability.

## 2. Testing Areas

### LLM Testing and Response Quality
- LLM response validation.
- Response accuracy and relevance.
- Hallucination testing.
- Unsupported claim detection.
- AI response evaluation datasets.

### Prompt Engineering and Security
- Prompt engineering for QA.
- Prompt injection testing.
- AI security testing.
- Data leakage testing.
- Privacy testing.

### Reliability and Framework Validation
- AI robustness testing.
- AI-assisted bug analysis.
- AI-assisted test documentation.
- QA framework integration.
- QA portfolio validation.

## 3. Automated Tests

The 15 Playwright AI test files are located in `tests/ai/`.

They cover response accuracy, bug analysis, test documentation, data leakage, evaluation datasets, framework integration, privacy, robustness, security, hallucinations, LLM testing, prompt engineering, prompt injection, framework validation, and portfolio development.

## 4. Documentation

The `documentation/` directory contains 17 Markdown files covering individual AI testing exercises:

- `ai-accuracy-tests.spec.md`
- `ai-assisted-bug-analysis.md`
- `ai-assisted-test-documentation.md`
- `ai-data-leakage-testing.md`
- `ai-evaluation-dataset.md`
- `ai-hallucination-testing.md`
- `ai-privacy-testing.md`
- `ai-robustness-testing.md`
- `ai-security-testing-summary.md`
- `ai-security-testing.md`
- `ai-testing-framework-integration.md`
- `llm-testing.md`
- `prompt-engineering.md`
- `prompt-injection-testing.md`
- `promptfoo-introduction.md`
- `qa-framework-validation.md`
- `qa-portfolio-development.md`

## 5. Test Data

The `test-data/` directory contains 15 JSON files supporting the automated AI testing scenarios:

- `ai-accuracy-tests.spec.json`
- `ai-data-leakage-test-data.json`
- `ai-evaluation-dataset.json`
- `ai-framework-integration-data.json`
- `ai-privacy-test-data.json`
- `ai-robustness-test-data.json`
- `ai-security-test-data.json`
- `ai-test-documentation-data.json`
- `bug-analysis-test-data.json`
- `hallucination-test-data.json`
- `llm-test-data.json`
- `prompt-engineering-report.json`
- `prompt-injection-test-data.json`
- `qa-framework-validation-data.json`
- `qa-portfolio-data.json`

## 6. Tools and Technologies

- JavaScript.
- Node.js.
- Playwright.
- Promptfoo.
- JSON.
- Git and GitHub.

## 7. Important Limitations

- Some AI testing exercises use predefined mock responses.
- Some evaluations use deterministic JavaScript logic.
- These exercises do not connect to a live AI model or external AI API.
- Results demonstrate testing concepts and do not represent a production AI evaluation system.
- Promptfoo uses the Echo provider in the introductory exercise, validating prompt configuration and assertions rather than actual AI-generated response quality.

## 8. Project Goal

Demonstrate practical QA approaches for AI-assisted applications, including LLM response evaluation, prompt security, privacy, robustness, test documentation, and automated validation.
