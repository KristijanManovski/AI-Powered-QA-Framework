
const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const testData = require('../../ai-testing/test-data/ai-framework-integration-data.json');

test.describe('Part 33 - AI Testing Framework Integration', () => {

  test('TC01 - AI testing modules should be configured', async () => {
    expect(testData.modules.length).toBe(7);
  });

  test('TC02 - Every module should have an ID', async () => {
    for (const module of testData.modules) {
      expect(module.id).toBeTruthy();
    }
  });

  test('TC03 - Every module should have a name', async () => {
    for (const module of testData.modules) {
      expect(module.name).toBeTruthy();
    }
  });

  test('TC04 - Every module should have a category', async () => {
    for (const module of testData.modules) {
      expect(module.category).toBeTruthy();
    }
  });

  test('TC05 - Test files should exist', async () => {
    for (const module of testData.modules) {
      const filePath = path.join(process.cwd(), module.file);

      expect(
        fs.existsSync(filePath),
        `Missing test file: ${module.file}`
      ).toBe(true);
    }
  });

  test('TC06 - AI testing data should be valid', async () => {
    expect(Array.isArray(testData.modules)).toBe(true);
    expect(testData.modules.length).toBeGreaterThan(0);
  });

  test('TC07 - Module IDs should be unique', async () => {
    const ids = testData.modules.map(module => module.id);

    expect(new Set(ids).size).toBe(ids.length);
  });

  test('TC08 - Framework should contain security and quality modules', async () => {
    const categories = testData.modules.map(
      module => module.category
    );

    expect(categories).toContain('Security');
    expect(categories).toContain('AI Quality');
    expect(categories).toContain('AI Evaluation');
  });

});
