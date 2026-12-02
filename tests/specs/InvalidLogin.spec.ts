import { test, expect } from '../../src/customFixtures/PageFixture.js';
import { LoginTestData } from '../../src/test-data/LoginTestData.js';
import { LoginPageLocators } from '../../src/locators/LoginPageLocators.js';

test.describe('Login Validation with Invalid Credentials', () => {
    test("Should show error message for invalid credentials", async ({ loginPage, waitUtils }) => {
        await loginPage.navigateToLogin();
        await loginPage.login(LoginTestData.INVALID_USER.username, LoginTestData.INVALID_USER.password);
        await waitUtils.waitForVisible(LoginPageLocators.ERROR_MESSAGE);
    });
})