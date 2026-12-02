<<<<<<< HEAD
// src/pages/BasePage.ts
import type { PageActions } from '../helper/actions/PageActions.js';
import { UIActions } from '../actions/UIActions.js';
import { ExpectUtils } from '../assertions/ExpectUtils.js';
import { AssertUtils } from '../assertions/AssertUtils.js';
import * as allure from 'allure-js-commons';
import { ContentType } from 'allure-js-commons';
import { Logger } from '../utils/logger.js';

export interface ScopedLogger {
    debug(message: string): void;
    info(message: string): void;
    warn(message: string): void;
    error(message: string | Error): void;
    step(message: string): void;
}

export abstract class BasePage {
    protected readonly pageActions: PageActions;
    protected readonly uiActions: UIActions;
    protected readonly expectUtils: ExpectUtils;
    protected readonly assertUtils: AssertUtils;
    protected readonly log: ScopedLogger;
    private readonly scope: string;

    constructor(protected actions: PageActions, scope?: string) {
        this.scope = scope ?? this.constructor.name;
        this.pageActions = actions;
        this.uiActions = new UIActions(actions);
        this.expectUtils = new ExpectUtils(actions);
        this.assertUtils = new AssertUtils();

        this.log = {
            debug: (msg: string) => Logger.debug(`[${this.scope}] ${msg}`),
            info: (msg: string) => Logger.info(`[${this.scope}] ${msg}`),
            warn: (msg: string) => Logger.warn(`[${this.scope}] ${msg}`),
            error: (err: string | Error) =>
                err instanceof Error
                    ? Logger.error(err)
                    : Logger.error(`[${this.scope}] ${err}`),
            step: (msg: string) => Logger.step(`[${this.scope}] ${msg}`),
        };
    }

    /**
     * Wraps any page action or business flow inside a structured Allure step and Winston log.
     */
    protected async step<T>(stepName: string, action: () => Promise<T>): Promise<T> {
        Logger.step(`[${this.scope}] ${stepName}`);
        return await allure.step(stepName, async () => {
            try {
                return await action();
            } catch (error) {
                Logger.error(
                    error instanceof Error
                        ? error
                        : `[${this.scope}] Step failed: ${stepName} - ${String(error)}`
                );
                throw error;
            }
        });
    }

    /**
     * Logs a standalone informational step in both the Allure report and Winston log.
     */
    protected async logStep(message: string): Promise<void> {
        Logger.step(`[${this.scope}] ${message}`);
        await allure.step(message, async () => { });
    }

    /**
     * Attaches JSON payloads (e.g., API responses or test data) to the Allure report.
     */
    protected async attachJson(name: string, data: unknown): Promise<void> {
        Logger.debug(`[${this.scope}] Attaching JSON to Allure: ${name}`);
        await allure.attachment(name, JSON.stringify(data, null, 2), ContentType.JSON);
    }

    /**
     * Attaches plain text logs to the Allure report.
     */
    protected async attachText(name: string, content: string): Promise<void> {
        Logger.debug(`[${this.scope}] Attaching text to Allure: ${name}`);
        await allure.attachment(name, content, ContentType.TEXT);
    }
}





/*import type { PageActions } from '../helper/actions/PageActions.js';
import { UIActions } from '../actions/UIActions.js';
import { ExpectUtils } from '../assertions/ExpectUtils.js';
import * as allure from 'allure-js-commons';
=======
import { PageActions } from '../helper/actions/PageActions.js';
import { UIActions } from '../actions/UIActions.js';
import { ExpectUtils } from '../assertions/ExpectUtils.js';
>>>>>>> branch

export abstract class BasePage {
    protected readonly pageActions: PageActions;
    protected readonly uiActions: UIActions;
    protected readonly expectUtils: ExpectUtils;

<<<<<<< HEAD
    constructor(protected actions: PageActions) {
=======
    constructor(actions: PageActions) {
>>>>>>> branch
        this.pageActions = actions;
        this.uiActions = new UIActions(actions);
        this.expectUtils = new ExpectUtils(actions);
    }
<<<<<<< HEAD
}*/
=======
}
>>>>>>> branch
