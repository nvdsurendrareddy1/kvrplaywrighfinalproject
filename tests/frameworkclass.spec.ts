import { expect, test } from "@playwright/test";

test('Framework Class', async ({ page }) => {

    await page.goto('https://tutorialsninja.com/demo');

    await page.locator('a[title="My Account"]').click();
    await page.locator('//a[normalize-space()="Login"]').click();

    await page.locator('#input-email').fill('testingtesting@gmail.com');
    await page.locator('#input-password').fill('testing');
    await page.locator('input[value="Login"]').click();

    await page.waitForURL('https://tutorialsninja.com/demo/index.php?route=account/account');

    const text = page.locator('//h2[normalize-space()="My Account"]');
    await expect(text).toContainText('My Account');
})