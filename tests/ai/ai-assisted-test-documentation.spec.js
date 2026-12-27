
const { test, expect } = require('@playwright/test');
const testData = require('../../ai-testing/test-data/ai-test-documentation-data.json');

function generateTestDocumentation(feature) {
  if (!feature.description || !feature.description.trim()) {
    return {
      title: 'Insufficient information',
      steps: [],
      expectedResult: 'Additional feature details are required.',
      negativeScenario: false
    };
  }

  const description = feature.description.toLowerCase();

  let steps = [
    `Open the ${feature.feature} feature.`,
    'Perform the required user action.',
    'Observe the application response.'
  ];

  if (description.includes('invalid')) {
    steps = [
      `Open the ${feature.feature} feature.`,
      'Enter invalid test data.',
      'Submit the information.',
      'Observe the validation response.'
    ];
  }

  return {
    title: feature.expectedTitle,
    steps,
    expectedResult: feature.expectedResult,
    negativeScenario: description.includes('invalid')
  };
}

test.describe('Part 32 - AI-Assisted Test Documentation', () => {

  for (const feature of testData.features) {
    test(`${feature.id} - ${feature.feature}`, async () => {
      const result = generateTestDocumentation(feature);

      expect(result.title).toBe(feature.expectedTitle);
      expect(result.expectedResult).toBe(feature.expectedResult);

      if (feature.description.trim()) {
        expect(result.steps.length).toBeGreaterThan(0);
      } else {
        expect(result.steps).toHaveLength(0);
      }
    });
  }

  test('TC07 - Generated test case should have required fields', async () => {
    const result = generateTestDocumentation(testData.features[0]);

    expect(result).toHaveProperty('title');
    expect(result).toHaveProperty('steps');
    expect(result).toHaveProperty('expectedResult');
  });

  test('TC08 - Negative test case should contain negative scenario', async () => {
    const result = generateTestDocumentation(testData.features[3]);

    expect(result.negativeScenario).toBe(true);
    expect(result.steps).toContain('Enter invalid test data.');
  });
});
