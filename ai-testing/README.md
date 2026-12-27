# AI Testing

## Project Overview

This directory contains AI and Large Language Model (LLM) testing exercises, supporting documentation, predefined test data, and evaluation examples.

The project demonstrates QA approaches for evaluating AI-assisted functionality, response quality, security, privacy, and reliability.

## Testing Areas

### LLM Testing and Response Quality

- LLM response validation
- Response accuracy and relevance
- Hallucination testing
- Unsupported claim detection
- AI response evaluation datasets

### Prompt Engineering and Security

- Prompt engineering for QA
- Prompt injection testing
- AI security testing
- Data leakage testing
- Privacy testing

### Reliability and Framework Validation

- AI robustness testing
- AI-assisted bug analysis
- AI-assisted test documentation
- QA framework integration
- QA portfolio validation

## Folder Structure

```text
ai-testing/
├── documentation/
│   ├── AI and LLM testing documentation
│   ├── security and privacy documentation
│   ├── evaluation documentation
│   └── QA framework documentation
├── test-data/
│   ├── JSON test datasets
│   └── predefined evaluation data
└── README.md
```

## Automated Tests

The Playwright AI test files are located in `tests/ai/`:

- `ai-accuracy-tests.spec.js`
- `ai-assisted-bug-analysis.spec.js`
- `ai-assisted-test-documentation.spec.js`
- `ai-data-leakage-testing.spec.js`
- `ai-evaluation-dataset.spec.js`
- `ai-framework-integration.spec.js`
- `ai-privacy-testing.spec.js`
- `ai-robustness-testing.spec.js`
- `ai-security-testing.spec.js`
- `hallucination-tests.spec.js`
- `llm-tests.spec.js`
- `prompt-engineering.spec.js`
- `prompt-injection-testing.spec.js`
- `qa-framework-validation.spec.js`
- `qa-portfolio-development.spec.js`

## Test Data

The `test-data/` directory contains JSON files supporting AI testing scenarios, evaluation datasets, security checks, and framework validation.

## Tools and Technologies

- JavaScript
- Node.js
- Playwright
- Promptfoo
- JSON
- Git and GitHub

## Important Limitations

- Some AI testing exercises use predefined mock responses.
- Some evaluations use deterministic JavaScript logic.
- These exercises do not connect to a live AI model or external AI API.
- Results demonstrate testing concepts and do not represent a production AI evaluation system.

## Project Goal

Demonstrate practical QA approaches for AI-assisted applications, including LLM response evaluation, prompt security, privacy, robustness, test documentation, and automated validation.