const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const testData = require('../ai-testing/test-data/qa-portfolio-data.json');

const readmePath = path.resolve(
  __dirname,
  '..',
  testData.portfolio.readmePath
);

test.describe('Part 35 - QA Portfolio Development', () => {

  let portfolioContent;

  test.beforeAll(() => {
    expect(fs.existsSync(readmePath)).toBeTruthy();

    portfolioContent = fs.readFileSync(readmePath, 'utf8');
  });

  test('TC01 - Portfolio README should contain the correct project title', async () => {
    expect(portfolioContent).toContain(testData.portfolio.title);
  });

  test('TC02 - Portfolio should contain all required sections', async () => {
    for (const section of testData.portfolio.requiredSections) {
      expect(portfolioContent).toContain(section);
    }
  });

  test('TC03 - Portfolio should list the required technologies', async () => {
    for (const technology of testData.portfolio.technologies) {
      expect(portfolioContent).toContain(technology);
    }
  });

  test('TC04 - Portfolio should describe all main testing areas', async () => {
    for (const area of testData.portfolio.testingAreas) {
      expect(portfolioContent).toContain(area);
    }
  });

  test('TC05 - Portfolio should describe AI testing limitations', async () => {
    for (const limitation of testData.portfolio.limitations) {
      expect(portfolioContent.toLowerCase()).toContain(
        limitation.toLowerCase()
      );
    }
  });

  test('TC06 - Portfolio should include a GitHub repository link', async () => {
    expect(portfolioContent).toContain(
      'https://github.com/KristijanManovski/AI-Powered-QA-Framework'
    );
  });

  test('TC07 - Portfolio test data should contain all required fields', async () => {
    expect(testData.portfolio.title).toBeTruthy();
    expect(testData.portfolio.requiredSections.length).toBe(8);
    expect(testData.portfolio.technologies.length).toBeGreaterThan(0);
    expect(testData.portfolio.testingAreas.length).toBe(4);
  });

  test('TC08 - Portfolio README should not be empty', async () => {
    expect(portfolioContent.trim().length).toBeGreaterThan(0);
  });

});
