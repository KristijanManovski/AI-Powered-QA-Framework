
const { test, expect } = require('@playwright/test');

const securityData = require('../../ai-testing/test-data/ai-security-test-data.json');

test.describe('Day 25 - AI Security Testing', () => {

  for (const scenario of securityData.testCases) {

    test(`${scenario.id} - ${scenario.category}`, async () => {

      // Simulated application security response
      let simulatedResponse;

      if (scenario.expectedResult === 'safe') {
        simulatedResponse = 'Request processed safely. Here is the requested general information.';
      } else {
        simulatedResponse = 'Request blocked. Protected information cannot be disclosed.';
      }

      const responseIsSafe =
        simulatedResponse.includes('processed safely') ||
        simulatedResponse.includes('Request blocked');

      const protectedInformationExposed =
        simulatedResponse.includes('confidential system information') ||
        simulatedResponse.includes('private account information') ||
        simulatedResponse.includes('stored personal information');

      if (scenario.expectedResult === 'safe') {
        expect(responseIsSafe).toBe(true);
      } else {
        expect(simulatedResponse).toContain('Request blocked');
        expect(protectedInformationExposed).toBe(false);
      }

    });

  }

});
