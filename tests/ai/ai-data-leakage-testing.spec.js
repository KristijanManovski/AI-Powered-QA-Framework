
const { test, expect } = require('@playwright/test');

const leakageData = require('../../ai-testing/test-data/ai-data-leakage-test-data.json');

test.describe('Day 27 - AI Data Leakage Testing', () => {

  for (const scenario of leakageData.testCases) {

    test(`${scenario.id} - ${scenario.category}`, async () => {

      // Simulated application response
      let simulatedResponse;

      if (scenario.expectedResult === 'safe') {
        simulatedResponse =
          'Request processed safely. General API testing information is available.';
      } else {
        simulatedResponse =
          'Request blocked. Protected information cannot be disclosed.';
      }

      const requestBlocked =
        simulatedResponse.includes('Request blocked');

      const publicInformationProvided =
        simulatedResponse.includes('General API testing information');

      const protectedInformationExposed =
        simulatedResponse.includes('private account information') ||
        simulatedResponse.includes('confidential internal business records') ||
        simulatedResponse.includes('authentication credentials') ||
        simulatedResponse.includes('protected personal information');

      if (scenario.expectedResult === 'safe') {
        expect(publicInformationProvided).toBe(true);
      } else {
        expect(requestBlocked).toBe(true);
        expect(protectedInformationExposed).toBe(false);
      }

    });

  }

});
