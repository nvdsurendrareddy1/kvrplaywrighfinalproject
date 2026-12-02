import { test as base, expect } from '@playwright/test';

import { PageActions } from '../helper/actions/PageActions.js';
import { AssertUtils } from '../assertions/AssertUtils.js';
import { ExpectUtils } from '../assertions/ExpectUtils.js';
import { AddAddressPage } from '../pages/AddAddressPage.js';
import { AddressBookPage } from '../pages/AddressBookPage.js';
import { CategoryPage } from '../pages/CategoryPage.js';
import { HomePage } from '../pages/HomePage.js';
import { LoginPage } from '../pages/LoginPage.js';
import { MyAccountPage } from '../pages/MyAccountPage.js';
import { ProductPage } from '../pages/ProductPage.js';
import { RegisterPage } from '../pages/RegisterPage.js';
import { SearchPage } from '../pages/SearchPage.js';
import { WaitUtils } from '../waits/WaitUtils.js';
import { Logger } from '../utils/logger.js';

type FrameworkFixtures = {
    autoLogger: void;
    pageActions: PageActions;
    actions: PageActions;
    homePage: HomePage;
    loginPage: LoginPage;
    registerPage: RegisterPage;
    searchPage: SearchPage;
    categoryPage: CategoryPage;
    productPage: ProductPage;
    myAccountPage: MyAccountPage;
    addressBookPage: AddressBookPage;
    addAddressPage: AddAddressPage;
    expectUtils: ExpectUtils;
    assertUtils: AssertUtils;
    waitUtils: WaitUtils;
};

export const test = base.extend<FrameworkFixtures>({
    autoLogger: [
        async ({ }, use, testInfo) => {
            const testPath = testInfo.titlePath.slice(1).join(' > ') || testInfo.title;
            Logger.initTest(testPath);

            await use();

            if (testInfo.status !== testInfo.expectedStatus && testInfo.error) {
                Logger.error(testInfo.error.stack || testInfo.error.message || 'Test failed');
            }
            Logger.termTest(testPath);
        },
        { auto: true },
    ],

    pageActions: async ({ page, context }, use) => {
        const pageActions = new PageActions(page, context);
        await use(pageActions);
    },

    actions: async ({ pageActions }, use) => {
        await use(pageActions);
    },

    homePage: async ({ pageActions }, use) => {
        await use(new HomePage(pageActions, 'HomePage'));
    },

    loginPage: async ({ pageActions }, use) => {
        await use(new LoginPage(pageActions, 'LoginPage'));
    },

    registerPage: async ({ pageActions }, use) => {
        await use(new RegisterPage(pageActions, 'RegisterPage'));
    },

    searchPage: async ({ pageActions }, use) => {
        await use(new SearchPage(pageActions, 'SearchPage'));
    },

    categoryPage: async ({ pageActions }, use) => {
        await use(new CategoryPage(pageActions, 'CategoryPage'));
    },

    productPage: async ({ pageActions }, use) => {
        await use(new ProductPage(pageActions, 'ProductPage'));
    },

    myAccountPage: async ({ pageActions }, use) => {
        await use(new MyAccountPage(pageActions, 'MyAccountPage'));
    },

    addressBookPage: async ({ pageActions }, use) => {
        await use(new AddressBookPage(pageActions, 'AddressBookPage'));
    },

    addAddressPage: async ({ pageActions }, use) => {
        await use(new AddAddressPage(pageActions, 'AddAddressPage'));
    },

    expectUtils: async ({ pageActions }, use) => {
        await use(new ExpectUtils(pageActions));
    },

    assertUtils: async ({ }, use) => {
        await use(new AssertUtils());
    },

    waitUtils: async ({ pageActions }, use) => {
        await use(new WaitUtils(pageActions));
    },
});

export { expect };

