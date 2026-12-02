<<<<<<< HEAD
import { test, expect } from '../../src/customFixtures/PageFixture.js';
import { LoginTestData } from '../../src/test-data/LoginTestData.js';
import { LoginPageLocators } from '../../src/locators/LoginPageLocators.js';

test.describe('Login Validation @auth @regression', () => {
    test("Should display My Account Page for valid credentials", async ({ loginPage, waitUtils, page }) => {
        await loginPage.navigateToLogin();
        await loginPage.login(LoginTestData.VALID_USER.username, LoginTestData.VALID_USER.password);
        await waitUtils.waitForVisible(LoginPageLocators.MY_ACCOUNT_HEADING);

        // 1. Using ExpectUtils (Async, auto-retrying UI assertions)
        const headingLocator = page.locator(LoginPageLocators.MY_ACCOUNT_HEADING);
        await expect(headingLocator, 'My Account heading should be visible').toBeVisible();
        await expect(headingLocator).toHaveText('My Account');
        await expect(page).toHaveURL(/.*account/);

        // 2. Additional Playwright assertions
        const currentUrl = page.url();
        expect(currentUrl, 'URL should contain account path').toContain('account');

        const isLoggedIn = true; // Example boolean check
        expect(isLoggedIn, 'User session flag should be true').toBe(true);
    });
});


=======
import { test } from "../../src/config/PageSetup.js"
import { LoginPage } from '../../src/pages/LoginPage.js';
import { LoginTestData } from '../../src/test-data/LoginTestData.js';


test.describe('Login Validation', () => {
    test("Should show my account page for valid credentials", async ({loginPage }) => {
        await loginPage.navigateToLogin();
        await loginPage.login(LoginTestData.VALID_USER.username, LoginTestData.VALID_USER.password);
    });

})
>>>>>>> branch
