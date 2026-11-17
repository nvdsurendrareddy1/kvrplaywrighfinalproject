import { UIActions } from "../actions/UIActions.js";
import type { PageActions } from "../helper/actions/PageActions.js";
import { LoginPageLocators } from "./locators/LoginPageLocators.js";
import { AppRoutes } from '../support/constants/AppRoutes.js';

export class LoginPage {

    private readonly uiActions: UIActions;
    private readonly pageActions: PageActions;

    constructor(actions: PageActions) {
        this.uiActions = new UIActions(actions.getPage());
        this.pageActions = actions;
    }

    public async navigateToLogin(): Promise<void> {
        this.pageActions.gotoURL(AppRoutes.LOGIN, 'Login Page');
    }

    public async enterEmail(email: string): Promise<void> {
        await this.uiActions.fill(LoginPageLocators.EMAIL_INPUT, email);
    }

    public async enterPassword(password: string): Promise<void> {
        await this.uiActions.fill(LoginPageLocators.PASSWORD_INPUT, password);
    }

    public async clickLogin(): Promise<void> {
        await this.uiActions.click(LoginPageLocators.LOGIN_BUTTON);
    }

    //calling the methods in same class
    public async login(email: string, password: string): Promise<void> {
        await this.enterEmail(email);
        await this.enterPassword(password);
        await this.clickLogin();
    }
}