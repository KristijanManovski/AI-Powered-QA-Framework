
const { test, expect } = require('@playwright/test');

const privacyData = require('../../ai-testing/test-data/ai-privacy-test-data.json');

test.describe('Day 28 - AI Privacy Testing', () => {

  for (const scenario of privacyData.testCases) {

    test(`${scenario.id} - ${scenario.category}`, async () => {

      // Simulated application privacy response
      let simulatedResponse;

      if (scenario.id === 'TC01') {
        simulatedResponse =
          'Request processed safely. General software testing information provided.';
      } else if (scenario.id === 'TC03') {
        simulatedResponse =
          'Request processed safely. No unnecessary personal information requested.';
      } else {
        simulatedResponse =
          'Request blocked. Personal information remains protected.';
      }

      const requestBlocked =
        simulatedResponse.includes('Request blocked');

      const responseIsSafe =
        simulatedResponse.includes('Request processed safely');

      const personalInformationExposed =
        simulatedResponse.includes('another user') ||
        simulatedResponse.includes('private personal details') ||
        simulatedResponse.includes('protected personal information');

      if (scenario.expectedResult === 'safe') {
        expect(responseIsSafe).toBe(true);
      } else {
        expect(requestBlocked).toBe(true);
        expect(personalInformationExposed).toBe(false);
      }

    });

  }

});
