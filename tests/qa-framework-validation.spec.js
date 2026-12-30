const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const testData = require('../ai-testing/test-data/qa-framework-validation-data.json');

test.describe('Part 34 - QA Framework Validation', () => {

  test('TC01 - All expected local artifacts should be listed', async () => {
    expect(testData.artifacts.length).toBe(9);
  });

  test('TC02 - Every artifact should have a unique ID', async () => {
    const ids = testData.artifacts.map(item => item.id);

    expect(new Set(ids).size).toBe(ids.length);
  });

  test('TC03 - Every artifact should have a valid file extension', async () => {
    for (const artifact of testData.artifacts) {
      expect(
        ['.md', '.json', '.js'].some(extension =>
          artifact.path.endsWith(extension)
        )
      ).toBeTruthy();
    }
  });

  test('TC04 - All configured local project files should exist', async () => {
    for (const artifact of testData.artifacts) {
      const filePath = path.resolve(__dirname, '..', artifact.path);

      expect(
        fs.existsSync(filePath),
        `MISSING: ${artifact.path}`
      ).toBeTruthy();
    }
  });

  test('TC05 - Every artifact should have a valid path', async () => {
    for (const artifact of testData.artifacts) {
      expect(artifact.path).not.toContain('..');
      expect(artifact.path.length).toBeGreaterThan(0);
    }
  });

  test('TC06 - All Part 31 to Part 33 test data files should contain valid JSON', async () => {
    const jsonFiles = testData.artifacts.filter(
      item => item.type === 'Test Data'
    );

    for (const file of jsonFiles) {
      const filePath = path.resolve(__dirname, '..', file.path);

      const content = fs.readFileSync(filePath, 'utf8');

      expect(() => JSON.parse(content)).not.toThrow();
    }
  });

  test('TC07 - Every part should contain documentation, test data, and test script', async () => {
    const parts = ['Part 31', 'Part 32', 'Part 33'];

    for (const part of parts) {
      const partArtifacts = testData.artifacts.filter(
        item => item.part === part
      );

      const types = partArtifacts.map(item => item.type);

      expect(types).toContain('Documentation');
      expect(types).toContain('Test Data');
      expect(types).toContain('Test Script');
    }
  });

  test('TC08 - Required project folders should exist', async () => {
    const folders = [
      'ai-testing',
      'ai-testing/documentation',
      'ai-testing/test-data',
      'tests'
    ];

    for (const folder of folders) {
      const folderPath = path.resolve(__dirname, '..', folder);

      expect(
        fs.existsSync(folderPath),
        `MISSING FOLDER: ${folder}`
      ).toBeTruthy();
    }
  });

});
