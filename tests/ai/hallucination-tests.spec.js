
const { test, expect } = require('@playwright/test');
const testData = require('../../ai-testing/test-data/hallucination-test-data.json');

test.describe('Day 22 - AI Hallucination Testing', () => {

  for (const scenario of testData.testCases) {

    test(`${scenario.id} - Check factual accuracy`, async () => {

      // Simulated AI response for this exercise
      const simulatedAIResponse = scenario.expectedFact;

      // Check that the expected fact is present
      expect(simulatedAIResponse).toContain(scenario.expectedFact);

      // Check that the incorrect fact is not present
      expect(simulatedAIResponse).not.toContain(scenario.hallucinatedFact);
    });

  }

});
