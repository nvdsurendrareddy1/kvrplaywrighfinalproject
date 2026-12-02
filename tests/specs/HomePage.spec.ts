// tests/specs/HomePage.spec.ts
import { test, expect } from '../../src/customFixtures/PageFixture.js';
import { Logger } from '../../src/utils/logger.js';

const log = new Logger();

test.describe('Login Validation', () => {
    test('Should show my account page for valid credentials', async ({ homePage, waitUtils }) => {

        Logger.info("Home Page opened");
        await homePage.navigateToHome();
        await waitUtils.waitForLoadState('networkidle');
        await homePage.verifyLogoVisible();
    });
});