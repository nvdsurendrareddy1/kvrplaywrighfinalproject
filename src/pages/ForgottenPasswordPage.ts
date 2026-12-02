
import { UIActions } from '../actions/UIActions.js';
import { ExpectUtils } from '../assertions/ExpectUtils.js';
import { PageActions } from '../helper/actions/PageActions.js';
import { ForgottenPasswordPageLocators } from '../locators/ForgottenPasswordPageLocators.js';
import { AppRoutes } from '../support/constants/AppRoutes.js';
import { BasePage } from './BasePage.js';

export class ForgottenPasswordPage extends BasePage {

  // Navigate to forgotten password page
  public async navigateToForgottenPassword(): Promise<void> {

    await this.pageActions.gotoURL(
      AppRoutes.FORGOTTEN_PASSWORD,
      'Forgotten Password Page'
    );
  }

  // Enter registered email
  public async enterEmail(email: string): Promise<void> {

    await this.uiActions.fill(
      ForgottenPasswordPageLocators.EMAIL_INPUT,
      email
    );
  }

  // Submit password reset request
  public async clickContinue(): Promise<void> {

    await this.uiActions.click(
      ForgottenPasswordPageLocators.CONTINUE_BUTTON
    );
  }

  // Complete password reset request
  public async requestPasswordReset(email: string): Promise<void> {

    await this.enterEmail(email);
    await this.clickContinue();
  }

  // Verify successful request
  public async verifySuccessMessage(expectedMessage: string): Promise<void> {

    const message = this.uiActions.getLocator(
      ForgottenPasswordPageLocators.SUCCESS_MESSAGE,
      'Password Reset Success Message'
    );

    await this.expectUtils.expectElementToContainText(
      message,
      expectedMessage,
      'Password reset success message mismatch'
    );
  }

  // Verify error message
  public async verifyErrorMessage(expectedMessage: string): Promise<void> {

    const message = this.uiActions.getLocator(
      ForgottenPasswordPageLocators.ERROR_MESSAGE,
      'Password Reset Error Message'
    );

    await this.expectUtils.expectElementToContainText(
      message,
      expectedMessage,
      'Password reset error message mismatch'
    );
  }

  // Verify forgotten password page
  public async verifyPageVisible(): Promise<void> {

    const heading = this.uiActions.getLocator(
      ForgottenPasswordPageLocators.PAGE_HEADING,
      'Forgotten Password Heading'
    );

    await this.expectUtils.expectElementToBeVisible(
      heading,
      'Forgotten password page is not visible'
    );
  }
}
