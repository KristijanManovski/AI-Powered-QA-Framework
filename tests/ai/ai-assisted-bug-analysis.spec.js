
const { test, expect } = require('@playwright/test');
const testData = require('../../ai-testing/test-data/bug-analysis-test-data.json');

// Deterministic helper that simulates an AI-assisted analysis workflow.
function analyzeBugReport(description) {
  if (!description || !description.trim()) {
    return {
      category: 'Insufficient Information',
      severity: 'Unknown',
      suggestions: ['Request a clear bug description and reproduction steps.']
    };
  }

  const text = description.toLowerCase();

  if (text.includes('crash') || text.includes('unavailable')) {
    return {
      category: 'Application Stability',
      severity: 'Critical',
      suggestions: [
        'Check application logs.',
        'Investigate application availability.',
        'Verify whether the issue affects all users.'
      ]
    };
  }

  if (text.includes('checkout') || text.includes('place orders')) {
    return {
      category: 'Checkout',
      severity: 'High',
      suggestions: [
        'Verify the checkout workflow.',
        'Check order submission.',
        'Test checkout with valid test data.'
      ]
    };
  }

  if (text.includes('login') || text.includes('authentication')) {
    return {
      category: 'Authentication',
      severity: 'High',
      suggestions: [
        'Verify login functionality.',
        'Check authentication responses.',
        'Test valid and invalid credentials.'
      ]
    };
  }

  if (text.includes('slow') || text.includes('responds slowly')) {
    return {
      category: 'Performance',
      severity: 'Medium',
      suggestions: [
        'Measure response times.',
        'Review application performance logs.',
        'Repeat the test under different loads.'
      ]
    };
  }

  if (
    text.includes('alignment') ||
    text.includes('visual') ||
    text.includes('display')
  ) {
    return {
      category: 'UI',
      severity: 'Low',
      suggestions: [
        'Check page layout.',
        'Compare the interface with the expected design.',
        'Verify the issue across supported browsers.'
      ]
    };
  }

  return {
    category: 'General',
    severity: 'Unknown',
    suggestions: ['Collect more information about the issue.']
  };
}

test.describe('Part 31 - AI-Assisted Bug Analysis', () => {

  for (const bug of testData.bugReports) {
    test(`${bug.id} - ${bug.title}`, async () => {
      const result = analyzeBugReport(bug.description);

      expect(result.category).toBe(bug.expectedCategory);
      expect(result.severity).toBe(bug.expectedSeverity);
      expect(result.suggestions.length).toBeGreaterThan(0);
    });
  }

  test('TC07 - Analysis should return investigation suggestions', async () => {
    const result = analyzeBugReport(
      'Users cannot log in because authentication fails.'
    );

    expect(result.suggestions).toContain(
      'Verify login functionality.'
    );
  });

  test('TC08 - Unknown issues should request more information', async () => {
    const result = analyzeBugReport(
      'Something unexpected happened.'
    );

    expect(result.category).toBe('General');
    expect(result.suggestions).toContain(
      'Collect more information about the issue.'
    );
  });
});
