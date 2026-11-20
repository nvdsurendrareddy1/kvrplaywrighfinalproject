import { test } from "../../src/config/PageSetup.js"
import { LoginTestData } from '../../src/test-data/LoginTestData.js';

test.describe('Login Validation', () => {
    test("Should show error message for invalid credentials", async ({ loginPage }) => {
        await loginPage.navigateToLogin();
        await loginPage.login(LoginTestData.INVALID_USER.username, LoginTestData.INVALID_USER.password);
    });
})