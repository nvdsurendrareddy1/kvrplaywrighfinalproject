import type { PageActions } from "../helper/actions/PageActions.js";
import { BasePage } from "./BasePage.js";
import { LoginPageLocators } from "../locators/LoginPageLocators.js";
import { AppRoutes } from '../support/constants/AppRoutes.js';

export class LoginPage extends BasePage {
    /* constructor(actions: PageActions) {
         super(actions);
     }*/

    public async navigateToLogin(): Promise<void> {
        await this.pageActions.gotoURL(AppRoutes.LOGIN, 'Login Page');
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