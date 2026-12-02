import { test } from '../../src/config/PageSetup.js';
import { AssertUtils } from '../../src/assertions/AssertUtils.js';
import { ExpectUtils } from '../../src/assertions/ExpectUtils.js';
import { LoginTestData } from '../../src/test-data/LoginTestData.js';

/*test('Framework Class', async ({ page, actions, loginPage, assertUtils, expectUtils }) => {

    await loginPage.navigateToLogin();
    await loginPage.login(
        LoginTestData.VALID_USER.username,
        LoginTestData.VALID_USER.password
    );

    await page.waitForURL(/route=account\/account/);

    const accountHeading = page.locator('h2', { hasText: 'My Account' });
    await expectUtils.expectPageToHaveURL(/route=account\/account/);
    await expectUtils.expectElementToBeVisible(accountHeading);
    await expectUtils.expectElementToContainText(accountHeading, 'My Account');

    assertUtils.assertTrue(page.url().includes('route=account/account'), 'User is on the account page');
    assertUtils.assertEquals(await accountHeading.textContent(), 'My Account', 'My Account heading text');
});*/