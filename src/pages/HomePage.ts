<<<<<<< HEAD
import type { PageActions } from '../helper/actions/PageActions.js';
import { AppRoutes } from '../support/constants/AppRoutes.js';
import { BasePage } from './BasePage.js';
import { HomePageLocators } from '../locators/HomePageLocatos.js';

export class HomePage extends BasePage {
    /*  constructor(actions: PageActions) {
          super(actions);
      }*/
    public async navigateToHome(): Promise<void> {
        await this.pageActions.gotoURL(AppRoutes.HOME, "Home Page");

        await this.pageActions.waitForLoadState('networkidle');
=======
import { UIActions } from '../actions/UIActions.js';
import { ExpectUtils } from '../assertions/ExpectUtils.js';
import type { PageActions } from '../helper/actions/PageActions.js';
import { AppRoutes } from '../support/constants/AppRoutes.js';
import { BasePage } from './BasePage.js';
import { HomePageLocators } from './locators/HomePageLocatos.js';


export class HomePage extends BasePage {
    

    public async navigateToHome(): Promise<void> {
        this.pageActions.gotoURL(AppRoutes.HOME, "Home Page");

        await this.pageActions.waitForLoadState('networkidle');


        //await this.pageActions.waitForLoadState("load");
>>>>>>> branch
    }

    public async verifyLogoVisible(): Promise<void> {
        const logo = this.uiActions.getLocator(HomePageLocators.QAFOX_LOGO, "QAfox Logo");

<<<<<<< HEAD
=======

>>>>>>> branch
        await this.expectUtils.expectElementToBeVisible(logo, "QA Fox logo is visible");
    }
}