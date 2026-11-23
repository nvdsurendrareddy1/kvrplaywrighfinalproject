export { test, expect } from '../customFixtures/PageFixture.js';





















































/*import { test as base } from "@playwright/test";
import { PageActions } from '../helper/actions/PageActions.js';
import { createPageFixtures, type PageFixtureType } from '../customFixtures/PageFixture.js';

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
    addAddressPage: async ({ pageObjects }, use) => {
        await use(pageObjects.addAddressPage);
    },
    addressBookPage: async ({ pageObjects }, use) => {
        await use(pageObjects.addressBookPage);
    },
    categoryPage: async ({ pageObjects }, use) => {
        await use(pageObjects.categoryPage);
    },
    changePasswordPage: async ({ pageObjects }, use) => {
        await use(pageObjects.changePasswordPage);
    },
    editAccountPage: async ({ pageObjects }, use) => {
        await use(pageObjects.editAccountPage);
    },
    editAddressPage: async ({ pageObjects }, use) => {
        await use(pageObjects.editAddressPage);
    },
    forgottenPasswordPage: async ({ pageObjects }, use) => {
        await use(pageObjects.forgottenPasswordPage);
    },
    myAccountPage: async ({ pageObjects }, use) => {
        await use(pageObjects.myAccountPage);
    },
    productPage: async ({ pageObjects }, use) => {
        await use(pageObjects.productPage);
    },
    registerPage: async ({ pageObjects }, use) => {
        await use(pageObjects.registerPage);
    },
    searchPage: async ({ pageObjects }, use) => {
        await use(pageObjects.searchPage);
    },
});

export { expect } from "@playwright/test";*/