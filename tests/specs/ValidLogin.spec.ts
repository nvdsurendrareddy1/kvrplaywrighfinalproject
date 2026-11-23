import { expect, test } from '../../src/config/PageSetup.js';
import { LoginTestData } from '../../src/test-data/LoginTestData.js';
import { LoginPageLocators } from '../../src/locators/LoginPageLocators.js';

test.describe('Login Validation @auth @regression', () => {
    test("Should display My Account Page for valid credentials", async ({ loginPage, waitUtils }) => {
        await loginPage.navigateToLogin();
        await loginPage.login(LoginTestData.VALID_USER.username, LoginTestData.VALID_USER.password);
        await waitUtils.waitForVisible(LoginPageLocators.MY_ACCOUNT_HEADING);
    });
});


