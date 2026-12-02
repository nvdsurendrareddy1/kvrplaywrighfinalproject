<<<<<<< HEAD
import { test, expect } from '../../src/customFixtures/PageFixture.js';
import { LoginTestData } from '../../src/test-data/LoginTestData.js';
import { LoginPageLocators } from '../../src/locators/LoginPageLocators.js';

test.describe('Login Validation with Invalid Credentials', () => {
    test("Should show error message for invalid credentials", async ({ loginPage, waitUtils }) => {
        await loginPage.navigateToLogin();
        await loginPage.login(LoginTestData.INVALID_USER.username, LoginTestData.INVALID_USER.password);
        await waitUtils.waitForVisible(LoginPageLocators.ERROR_MESSAGE);
=======
import { test } from "../../src/config/PageSetup.js"
import type { BrowserContext, Page } from '@playwright/test'
import { LoginPage } from '../../src/pages/LoginPage.js';
import { LoginTestData } from '../../src/test-data/LoginTestData.js';
import { PageActions } from '../../src/helper/actions/PageActions.js';

test.describe('Login Validation', () => {
    test("Should show error message for invalid credentials", async ({ loginPage }) => {
        await loginPage.navigateToLogin();
        await loginPage.login(LoginTestData.INVALID_USER.username, LoginTestData.INVALID_USER.password);
>>>>>>> branch
    });
})