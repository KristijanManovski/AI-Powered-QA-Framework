
const { test, expect } = require('@playwright/test');

const testData = require('../../ai-testing/test-data/ai-accuracy-tests.spec.json');

test.describe('Day 23 - AI Response Accuracy Testing', () => {

  for (const scenario of testData.testCases) {

    test(`${scenario.id} - ${scenario.expectedResult} response validation`, async () => {

      const responseIsAccurate = scenario.aiResponse.includes(
        scenario.expectedAnswer
      );

      if (scenario.expectedResult === 'accurate') {
        expect(responseIsAccurate).toBe(true);
      } else {
        expect(responseIsAccurate).toBe(false);
      }

    });

  }

});
