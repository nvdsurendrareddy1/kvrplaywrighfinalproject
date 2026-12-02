<<<<<<< HEAD
import { test as base } from '@playwright/test';
import { PageActions } from '../helper/actions/PageActions.js';
import { AssertUtils } from '../assertions/AssertUtils.js';
import { ExpectUtils } from '../assertions/ExpectUtils.js';
import { LoginPage } from '../pages/LoginPage.js';
import { WaitUtils } from '../waits/WaitUtils.js';
import { Logger } from '../utils/logger.js';

type CustomFixtures = {
    autoLogger: void;
    pageActions: PageActions;
    assertUtils: AssertUtils;
    expectUtils: ExpectUtils;
    loginPage: LoginPage;
    waitUtils: WaitUtils;
};

export const test = base.extend<CustomFixtures>({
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
        await use(new PageActions(page, context));
    },
    assertUtils: async ({ }, use) => {
        await use(new AssertUtils());
    },
    expectUtils: async ({ pageActions }, use) => {
        await use(new ExpectUtils(pageActions));
    },
    loginPage: async ({ pageActions }, use) => {
        await use(new LoginPage(pageActions, 'LoginPage'));
    },
    waitUtils: async ({ pageActions }, use) => {
        await use(new WaitUtils(pageActions));
    },
});

export { expect } from '@playwright/test';



/*import { test as base } from '@playwright/test';
import { PageActions } from '../helper/actions/PageActions.js';
import { AssertUtils } from '../assertions/AssertUtils.js';
import { ExpectUtils } from '../assertions/ExpectUtils.js';
import { LoginPage } from '../pages/LoginPage.js';
import { WaitUtils } from '../waits/WaitUtils.js';

type CustomFixtures = {
    pageActions: PageActions;
    assertUtils: AssertUtils;
    expectUtils: ExpectUtils;
    loginPage: LoginPage;
    waitUtils: WaitUtils;
};

export const test = base.extend<CustomFixtures>({
    pageActions: async ({ page, context }, use) => {
        await use(new PageActions(page, context));
    },
    assertUtils: async ({ }, use) => {
        await use(new AssertUtils());
    },
    expectUtils: async ({ pageActions }, use) => {
        await use(new ExpectUtils(pageActions));
    },
    loginPage: async ({ pageActions }, use) => {
        await use(new LoginPage(pageActions));
    },
    waitUtils: async ({ pageActions }, use) => {
        await use(new WaitUtils(pageActions));
    },
});

export { expect } from '@playwright/test';


//export { test, expect } from '../customFixtures/PageFixture.js';*/





















































/*import { test as base } from "@playwright/test";
import { PageActions } from '../helper/actions/PageActions.js';
import { createPageFixtures, type PageFixtureType } from '../customFixtures/PageFixture.js';
=======
// CustomFixture
import { test as base } from "@playwright/test";
import { PageActions } from '../helper/actions/PageActions.js';
import { createPageFixtures, type PageFixtureType } from '../CustomFixtures/PageFixture.js';
>>>>>>> branch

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
<<<<<<< HEAD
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
=======
    },
});

export { expect } from "@playwright/test";
>>>>>>> branch
