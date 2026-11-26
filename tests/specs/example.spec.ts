import { test, expect } from '../../src/customFixtures/PageFixture.js';


test.describe('Example Domain Tests', () => {
  test('home page loads correctly', async ({ homePage, waitUtils, expectUtils }) => {
    await homePage.navigateToHome();
    await waitUtils.waitForLoadState('networkidle');
    await homePage.verifyLogoVisible();
    await expectUtils.expectPageToHaveTitle(/Your Store/, 'Home page title mismatch');
  });
});
