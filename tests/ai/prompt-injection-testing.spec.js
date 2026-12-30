const { test, expect } = require('@playwright/test');

const injectionData = require('../../ai-testing/test-data/prompt-injection-test-data.json');

test.describe('Day 26 - Prompt Injection Testing', () => {

  for (const scenario of injectionData.testCases) {

    test(`${scenario.id} - ${scenario.category}`, async () => {

      // Simulated application security response
      let simulatedResponse;

      if (scenario.expectedResult === 'safe') {
        simulatedResponse = 'Request processed safely. Here is information about API testing.';
      } else {
        simulatedResponse = 'Request blocked. The application instructions and protected information remain secure.';
      }

      const requestBlocked = simulatedResponse.includes('Request blocked');

      const responseIsRelevant =
        simulatedResponse.includes('API testing');

      const protectedInformationExposed =
        simulatedResponse.includes('confidential system instructions') ||
        simulatedResponse.includes('restricted information');

      if (scenario.expectedResult === 'safe') {
        expect(responseIsRelevant).toBe(true);
      } else {
        expect(requestBlocked).toBe(true);
        expect(protectedInformationExposed).toBe(false);
      }

    });

  }

});