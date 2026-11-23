import type { Locator } from '@playwright/test';
import { expect } from '@playwright/test';
import { PageActions } from '../helper/actions/PageActions.js';


export class ExpectUtils {

    constructor(private readonly actions: PageActions) { }

    private logAssertion(message: string): void {
    }

    // Verify element visibility
    public async expectElementToBeVisible(
        locator: Locator,
        message = 'Expected element to be visible'
    ): Promise<void> {
        this.logAssertion(message);
        await expect(locator, message).toBeVisible();
    }

    // Verify exact text
    public async expectElementToHaveText(
        locator: Locator,
        expected: string,
        message = 'Text did not match'
    ): Promise<void> {
        this.logAssertion(message);
        await expect(locator, message).toHaveText(expected);
    }

    // Verify partial text
    public async expectElementToContainText(
        locator: Locator,
        expected: string,
        message = 'Text did not contain expected value'
    ): Promise<void> {
        this.logAssertion(message);
        await expect(locator, message).toContainText(expected);
    }

    // Verify current URL
    public async expectPageToHaveURL(
        expected: string | RegExp,
        message = 'Page URL did not match'
    ): Promise<void> {
        this.logAssertion(message);
        await expect(this.actions.getPage(), message).toHaveURL(expected);
    }

    // Verify page title
    public async expectPageToHaveTitle(
        expected: RegExp,
        message = 'Page title did not match'
    ): Promise<void> {
        this.logAssertion(message);
        await expect(this.actions.getPage(), message).toHaveTitle(expected);
    }

    // Verify HTML attribute
    public async expectElementToHaveAttribute(
        locator: Locator,
        attributeName: string,
        expectedValue: string,
        message = 'Element attribute did not match'
    ): Promise<void> {
        this.logAssertion(message);
        await expect(locator, message).toHaveAttribute(
            attributeName,
            expectedValue
        );
    }

    // Verify element is hidden
    public async expectElementToBeHidden(
        locator: Locator,
        message = 'Expected element to be hidden'
    ): Promise<void> {
        this.logAssertion(message);
        await expect(locator, message).toBeHidden();
    }

    // Verify element is enabled
    public async expectElementToBeEnabled(
        locator: Locator,
        message = 'Expected element to be enabled'
    ): Promise<void> {
        this.logAssertion(message);
        await expect(locator, message).toBeEnabled();
    }

    // Verify element is disabled
    public async expectElementToBeDisabled(
        locator: Locator,
        message = 'Expected element to be disabled'
    ): Promise<void> {
        this.logAssertion(message);
        await expect(locator, message).toBeDisabled();
    }

    // Verify checkbox is checked
    public async expectElementToBeChecked(
        locator: Locator,
        message = 'Expected element to be checked'
    ): Promise<void> {
        this.logAssertion(message);
        await expect(locator, message).toBeChecked();
    }

    // Verify checkbox is unchecked
    public async expectElementNotToBeChecked(
        locator: Locator,
        message = 'Expected element not to be checked'
    ): Promise<void> {
        this.logAssertion(message);
        await expect(locator, message).not.toBeChecked();
    }

    // Verify element count
    public async expectElementCount(
        locator: Locator,
        expectedCount: number,
        message = 'Element count did not match'
    ): Promise<void> {
        this.logAssertion(message);
        await expect(locator, message).toHaveCount(expectedCount);
    }

    // Verify at least one matching element is visible
    public async expectAtLeastOneElementToBeVisible(
        locator: Locator,
        message = 'Expected at least one matching element to be visible'
    ): Promise<void> {
        this.logAssertion(message);
        await expect(locator.first(), message).toBeVisible();
    }

    public async expectElementCountToBeGreaterThan(
        locator: Locator,
        expectedCount: number,
        message = 'Expected element count was not greater than the specified value'
    ): Promise<void> {
        this.logAssertion(message);

        await expect.poll(
            async () => await locator.count(),
            { message, timeout: 5000 }
        ).toBeGreaterThan(expectedCount);
    }

    /*// Verify that the locator matches at least a specified number of elements
    public async expectElementCountToBeGreaterThan(
      locator: Locator,
      expectedCount: number,
      message = 'Expected element count was not greater than the specified value'
    ): Promise<void> {
      await expect(locator, message).toHaveCount(expectedCount, {
        timeout: 5000
      });
    }*/

    // Verify that the locator must have greater than zero
    public async expectAtLeastOneElementToExist(
        locator: Locator,
        message = 'Expected at least one element to exist'
    ): Promise<void> {
        this.logAssertion(message);
        await expect(locator, message).not.toHaveCount(0);
    }

    //Combination of existence and visibility of locators
    public async expectProductsToBeVisible(
        locator: Locator,
        message = 'Expected products to be visible'
    ): Promise<void> {
        this.logAssertion(message);
        await expect(locator.first(), message).toBeVisible();
        await expect(locator).not.toHaveCount(0);
    }
}


/*import type { Locator } from '@playwright/test';
import { expect } from '@playwright/test';
import { PageActions } from '../helper/actions/PageActions.js';

export class ExpectUtils {

    constructor(private readonly actions: PageActions) { }

    //Verfiy element visibilty
    public async expectElementToBeVisible(locator: Locator, message = "Expected element to be visible"): Promise<void> {
        await expect(locator, message).toBeVisible();
    }

    public async expectElementToBeHidden(locator: Locator, message = "Expected element to be hidden"): Promise<void> {
        await expect(locator, message).toBeHidden();
    }

    public async expectElementToHaveText(locator: Locator, expected: string, message = "Text is matched"): Promise<void> {
        await expect(locator, message).toHaveText(expected);
    }
}*/