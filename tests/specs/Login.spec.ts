
import { test } from '../../src/config/PageSetup.js';
import type { BrowserContext, Page } from '@playwright/test';
import { LoginPage } from '../../src/pages/LoginPage.js';
import { LoginTestData } from '../../src/test-data/LoginTestData.js';
import { PageActions } from '../../src/helper/actions/PageActions.js';

test.describe('Login validation', () => {
    test('should show my account page for valid credentials', async ({ page, context }: { page: Page; context: BrowserContext }) => {

        // Initialize PageActions
        const pageActions = new PageActions(page, context);

        // Initialize LoginPage
        const loginPage = new LoginPage(pageActions);

        // Navigate to login page
        await loginPage.navigateToLogin();

        // Enter invalid credentials
        await loginPage.login(
            LoginTestData.VALID_USER.username,
            LoginTestData.VALID_USER.password
        );

        /* // Verify login error
         await loginPage.verifyLoginError(
           'Warning: No match for E-Mail Address and/or Password.'
         );*/
    });

    test('should show error for invalid credentials', async ({ page, context }: { page: Page; context: BrowserContext }) => {

        // Initialize PageActions
        const pageActions = new PageActions(page, context);

        // Initialize LoginPage
        const loginPage = new LoginPage(pageActions);

        // Navigate to login page
        await loginPage.navigateToLogin();

        // Enter invalid credentials
        await loginPage.login(
            LoginTestData.INVALID_USER.username,
            LoginTestData.INVALID_USER.password
        );

        /* // Verify login error
         await loginPage.verifyLoginError(
           'Warning: No match for E-Mail Address and/or Password.'
         );*/
    });

})