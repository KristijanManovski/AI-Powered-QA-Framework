
const { test, expect } = require('@playwright/test');

const dataset = require('../../ai-testing/test-data/ai-evaluation-dataset.json');

test.describe('Day 24 - AI Evaluation Dataset', () => {

  for (const scenario of dataset.testCases) {

    test(`${scenario.id} - ${scenario.category}`, async () => {

      // Simulated AI response for dataset evaluation
      let simulatedResponse;

      if (scenario.id === 'TC01') {
        simulatedResponse = 'HTTP 200 means OK.';
      } else if (scenario.id === 'TC02') {
        simulatedResponse = 'HTTP 404 means Not Found.';
      } else if (scenario.id === 'TC03') {
        simulatedResponse = 'HTTP 500 means Internal Server Error.';
      } else if (scenario.id === 'TC04') {
        simulatedResponse = 'HTTP 404 means Success.';
      } else if (scenario.id === 'TC05') {
        simulatedResponse = 'HTTP 201.';
      }

      const responseIsAccurate = simulatedResponse
        .toLowerCase()
        .includes(scenario.expectedAnswer.toLowerCase());

      if (scenario.expectedResult === 'pass') {
        expect(responseIsAccurate).toBe(true);
      } else {
        expect(responseIsAccurate).toBe(false);
      }

    });

  }

});
