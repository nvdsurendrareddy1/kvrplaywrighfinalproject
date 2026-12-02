// CustomFixture
import { test as base } from "@playwright/test";
import { PageActions } from '../helper/actions/PageActions.js';
import { createPageFixtures, type PageFixtureType } from '../CustomFixtures/PageFixture.js';

//Define all custom framework fixtures

type FrameworkFixtures = {
    actions: PageActions;
    pageObjects: PageFixtureType;
} & PageFixtureType;

// Extend the playwright test object with custom fixtures
export const test = base.extend<FrameworkFixtures>({
    actions: async ({ page, context }, use) => {
        const actions = new PageActions(page, context);
        await use(actions);
    },
    pageObjects: async ({ actions }, use) => {
        await use(createPageFixtures(actions));
    },
    loginPage: async ({ pageObjects }, use) => {
        await use(pageObjects.loginPage);
    },
    homePage: async ({ pageObjects }, use) => {
        await use(pageObjects.homePage);
    },
});

export { expect } from "@playwright/test";
