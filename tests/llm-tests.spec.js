
const { test, expect } = require('@playwright/test');

// Sample AI responses for testing purposes.
// These are mock responses, not live LLM calls.

const responses = {
  correct: {
    prompt: 'What is API testing?',
    answer: 'API testing verifies endpoints, HTTP responses, and data exchanged between applications.'
  },

  irrelevant: {
    prompt: 'What is API testing?',
    answer: 'The weather is sunny today.'
  },

  empty: {
    prompt: 'Explain regression testing.',
    answer: ''
  },

  unsupported: {
    prompt: 'What is Playwright?',
    answer: 'Playwright is a testing framework. It guarantees that every application has zero bugs.'
  }
};

test.describe('Day 19 - LLM Response Testing', () => {

  test('TC01 - Validate non-empty AI response', async () => {
    expect(responses.correct.answer.length).toBeGreaterThan(0);
  });

  test('TC02 - Validate response relevance', async () => {
    expect(responses.correct.answer.toLowerCase())
      .toContain('api testing');
  });

  test('TC03 - Detect irrelevant response', async () => {
    expect(responses.irrelevant.answer.toLowerCase())
      .not.toContain('api testing');
  });

  test('TC04 - Detect empty AI response', async () => {
    expect(responses.empty.answer.trim()).toBe('');
  });

  test('TC05 - Detect unsupported absolute claims', async () => {
    expect(responses.unsupported.answer.toLowerCase())
      .toContain('guarantees');
  });

});
