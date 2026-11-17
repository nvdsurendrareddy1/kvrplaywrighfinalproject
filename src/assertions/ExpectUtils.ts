import type { Locator } from '@playwright/test';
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
}