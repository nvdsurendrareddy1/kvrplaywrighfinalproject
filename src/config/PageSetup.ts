import { test as base } from "@playwright/test";
import { PageActions } from '../helper/actions/PageActions.js';
import { setPageFixture } from '../CustomFixtures/PageFixture.js';

//Define all custom framework fixtures

type FrameworkFixtures = {
    actions: PageActions;
};

// Extend the playwright test object with custom fixtures
export const test = base.extend<FrameworkFixtures>({
    actions: async ({ page, context, browser }, use) => {

        //Intialize the shared page fixture
        setPageFixture({ browser, context, page });

        // Create an instance for page actions
        const actions = new PageActions(page, context);

        // make pageActions available to test
        await use(actions);

    },
});

export { expect } from "@playwright/test";