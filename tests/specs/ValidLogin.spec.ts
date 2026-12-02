import { test } from "../../src/config/PageSetup.js"
import { LoginPage } from '../../src/pages/LoginPage.js';
import { LoginTestData } from '../../src/test-data/LoginTestData.js';


test.describe('Login Validation', () => {
    test("Should show my account page for valid credentials", async ({loginPage }) => {
        await loginPage.navigateToLogin();
        await loginPage.login(LoginTestData.VALID_USER.username, LoginTestData.VALID_USER.password);
    });

})