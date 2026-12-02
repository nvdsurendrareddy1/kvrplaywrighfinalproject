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
    }

    public async verifyLogoVisible(): Promise<void> {
        this.log.info("Logo is diplaying")
        const logo = this.uiActions.getLocator(HomePageLocators.QAFOX_LOGO, "QAfox Logo");
        this.log.info("QA fox Logo is diplaying")
        await this.expectUtils.expectElementToBeVisible(logo, "QA Fox logo is visible");
    }
}