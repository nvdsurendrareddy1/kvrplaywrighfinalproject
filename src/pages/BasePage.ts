import type { PageActions } from '../helper/actions/PageActions.js';
import { UIActions } from '../actions/UIActions.js';
import { ExpectUtils } from '../assertions/ExpectUtils.js';

export abstract class BasePage {
    protected readonly pageActions: PageActions;
    protected readonly uiActions: UIActions;
    protected readonly expectUtils: ExpectUtils;

    constructor(actions: PageActions) {
        this.pageActions = actions;
        this.uiActions = new UIActions(actions);
        this.expectUtils = new ExpectUtils(actions);
    }
}