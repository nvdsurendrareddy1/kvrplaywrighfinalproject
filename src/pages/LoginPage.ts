import type { PageActions } from "../helper/actions/PageActions.js";
import { BasePage } from "./BasePage.js";
import { LoginPageLocators } from "../locators/LoginPageLocators.js";
import { AppRoutes } from '../support/constants/AppRoutes.js';
import { BasePage } from './BasePage.js';

export class LoginPage extends BasePage {
<<<<<<< HEAD
    /* constructor(actions: PageActions) {
         super(actions);
     }*/
=======

>>>>>>> branch

    public async navigateToLogin(): Promise<void> {
        this.log.info('URL Entered and lead to Login Page')
        await this.pageActions.gotoURL(AppRoutes.LOGIN, 'Login Page');
    }

    public async enterEmail(email: string): Promise<void> {
        this.log.info(`Attempting login for user: ${email}`);
        await this.uiActions.fill(LoginPageLocators.EMAIL_INPUT, email);
    }

    public async enterPassword(password: string): Promise<void> {
        this.log.info(`Attempting login for user: ${password}`);
        await this.uiActions.fill(LoginPageLocators.PASSWORD_INPUT, password);
    }

    public async clickLogin(): Promise<void> {
        this.log.info('Login submitted successfully');
        await this.uiActions.click(LoginPageLocators.LOGIN_BUTTON);
    }

    //calling the methods in same class
    public async login(email: string, password: string): Promise<void> {
        await this.enterEmail(email);
        await this.enterPassword(password);
        await this.clickLogin();
    }
}