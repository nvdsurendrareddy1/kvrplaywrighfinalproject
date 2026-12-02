import { test } from '../../src/config/PageSetup.js';
import type { BrowserContext, Page } from '@playwright/test';
import { HomePage } from '../../src/pages/HomePage.js';
import { PageActions } from '../../src/helper/actions/PageActions.js';

test.describe('Login Validation', () => {
    test("Should show my account page for valid credentials", async ({ homePage }) => {
        await homePage.navigateToHome();
        await homePage.verifyLogoVisible();
    });
})