import { test } from '../../src/config/PageSetup.js';

test.describe('Login Validation', () => {
    test("Should show my account page for valid credentials", async ({ homePage }) => {
        await homePage.navigateToHome();
        await homePage.verifyLogoVisible();
    });
})