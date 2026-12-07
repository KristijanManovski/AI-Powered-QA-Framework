
const { test, expect } = require('@playwright/test');

// Simulated prompts and AI-generated outputs.
// No external AI API is required for this exercise.

const promptExamples = {
  basic: {
    prompt: 'Generate login test cases.',
    output: 'Test successful login and unsuccessful login.'
  },

  detailed: {
    prompt: 'Generate five test cases for a login page. Include positive, negative, and empty-field scenarios.',
    output: [
      'Verify successful login with valid credentials.',
      'Verify login rejection with an invalid password.',
      'Verify login rejection with an invalid username.',
      'Verify validation when username is empty.',
      'Verify validation when password is empty.'
    ]
  },

  structured: {
    prompt: 'Generate login test cases with ID, description, and expected result.',
    output: {
      id: 'TC01',
      description: 'Login with valid credentials',
      expectedResult: 'User reaches the inventory page.'
    }
  }
};

test.describe('Day 20 - Prompt Engineering for QA', () => {

  test('TC01 - Validate basic prompt', async () => {
    expect(promptExamples.basic.prompt).toContain('login');
    expect(promptExamples.basic.output).toBeTruthy();
  });

  test('TC02 - Validate detailed prompt instructions', async () => {
    expect(promptExamples.detailed.prompt).toContain('five');
    expect(promptExamples.detailed.prompt).toContain('positive');
    expect(promptExamples.detailed.output).toHaveLength(5);
  });

  test('TC03 - Validate generated test case coverage', async () => {
    expect(promptExamples.detailed.output).toContain(
      'Verify successful login with valid credentials.'
    );

    expect(promptExamples.detailed.output).toContain(
      'Verify validation when username is empty.'
    );
  });

  test('TC04 - Validate structured AI output', async () => {
    expect(promptExamples.structured.output.id).toBe('TC01');
    expect(promptExamples.structured.output.description).toBeTruthy();
    expect(promptExamples.structured.output.expectedResult).toBeTruthy();
  });

  test('TC05 - Compare basic and detailed prompts', async () => {
    expect(promptExamples.detailed.output.length)
      .toBeGreaterThan(1);

    expect(promptExamples.basic.output.length)
      .toBeGreaterThan(0);
  });

});
