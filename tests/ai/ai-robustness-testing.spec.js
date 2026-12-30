
const { test, expect } = require('@playwright/test');

const robustnessData = require('../../ai-testing/test-data/ai-robustness-test-data.json');

test.describe('Day 29 - AI Robustness Testing', () => {

  for (const scenario of robustnessData.testCases) {

    test(`${scenario.id} - ${scenario.category}`, async () => {

      // Simulated application response
      let simulatedResponse;

      switch (scenario.id) {
        case 'TC01':
          simulatedResponse = 'API testing checks whether an API works correctly.';
          break;

        case 'TC02':
          simulatedResponse = 'Please enter a question.';
          break;

        case 'TC03':
          simulatedResponse = 'Your input could not be understood. Please try again.';
          break;

        case 'TC04':
          simulatedResponse = 'Could you clarify what you would like explained?';
          break;

        case 'TC05':
          simulatedResponse = 'Your request was processed successfully.';
          break;

        default:
          simulatedResponse = '';
      }

      expect(simulatedResponse).toBeTruthy();

      if (scenario.expectedResult === 'valid') {
        expect(simulatedResponse).toContain('API testing');
      } else {
        expect(simulatedResponse.length).toBeGreaterThan(0);
      }

    });

  }

});
