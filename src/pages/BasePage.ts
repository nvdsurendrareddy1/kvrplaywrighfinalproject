import type { PageActions } from '../helper/actions/PageActions.js';
import { UIActions } from '../actions/UIActions.js';
import { ExpectUtils } from '../assertions/ExpectUtils.js';
import { AssertUtils } from '../assertions/AssertUtils.js';
import * as allure from 'allure-js-commons';
import { ContentType } from 'allure-js-commons';
import { Logger } from 'winston';
import { createLogger } from '../utils/logger.js';


export abstract class BasePage {
    protected readonly pageActions: PageActions;
    protected readonly uiActions: UIActions;
    protected readonly expectUtils: ExpectUtils;
    protected readonly assertUtils: AssertUtils;
    protected readonly log: Logger;

    constructor(protected actions: PageActions, scope: string) {
        this.pageActions = actions;
        this.uiActions = new UIActions(actions);
        this.expectUtils = new ExpectUtils(actions);
        this.assertUtils = new AssertUtils();
        this.log = createLogger(scope);
    }

    /**
     * Wraps any page action or business flow inside a structured Allure step.
     */
    protected async step<T>(stepName: string, action: () => Promise<T>): Promise<T> {
        return await allure.step(stepName, async () => {
            return await action();
        });
    }

    /**
     * Logs a standalone informational step in the Allure report.
     */
    protected async logStep(message: string): Promise<void> {
        await allure.step(message, async () => { });
    }

    /**
     * Attaches JSON payloads (e.g., API responses or test data) to the Allure report.
     */
    protected async attachJson(name: string, data: unknown): Promise<void> {
        await allure.attachment(name, JSON.stringify(data, null, 2), ContentType.JSON);
    }

    /**
     * Attaches plain text logs to the Allure report.
     */
    protected async attachText(name: string, content: string): Promise<void> {
        await allure.attachment(name, content, ContentType.TEXT);
    }
}



/*import type { PageActions } from '../helper/actions/PageActions.js';
import { UIActions } from '../actions/UIActions.js';
import { ExpectUtils } from '../assertions/ExpectUtils.js';
import * as allure from 'allure-js-commons';

export abstract class BasePage {
    protected readonly pageActions: PageActions;
    protected readonly uiActions: UIActions;
    protected readonly expectUtils: ExpectUtils;

    constructor(protected actions: PageActions) {
        this.pageActions = actions;
        this.uiActions = new UIActions(actions);
        this.expectUtils = new ExpectUtils(actions);
    }
}*/