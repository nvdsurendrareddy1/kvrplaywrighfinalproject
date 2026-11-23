import { UIActions } from '../actions/UIActions.js';
import { ExpectUtils } from '../assertions/ExpectUtils.js';
import { PageActions } from '../helper/actions/PageActions.js';
import { ChangePasswordPageLocators } from '../locators/ChangePasswordPageLocators.js';
import { AppRoutes } from '../support/constants/AppRoutes.js';
import { BasePage } from './BasePage.js';

export class ChangePasswordPage extends BasePage {



  // Navigate to change password page
  public async navigateToChangePassword(): Promise<void> {

    await this.pageActions.gotoURL(
      AppRoutes.CHANGE_PASSWORD,
      'Change Password Page'
    );
  }

  // Enter new password
  public async enterPassword(password: string): Promise<void> {

    await this.uiActions.fill(
      ChangePasswordPageLocators.PASSWORD,
      password
    );
  }

  // Confirm new password
  public async enterConfirmPassword(password: string): Promise<void> {

    await this.uiActions.fill(
      ChangePasswordPageLocators.CONFIRM_PASSWORD,
      password
    );
  }

  // Submit password change
  public async clickContinue(): Promise<void> {

    await this.uiActions.click(
      ChangePasswordPageLocators.CONTINUE_BUTTON
    );
  }

  // Complete password change
  public async changePassword(
    password: string,
    confirmPassword: string
  ): Promise<void> {

    await this.enterPassword(password);
    await this.enterConfirmPassword(confirmPassword);
    await this.clickContinue();
  }

  // Verify password change success
  public async verifySuccessMessage(
    expectedMessage: string
  ): Promise<void> {

    const message = this.uiActions.getLocator(
      ChangePasswordPageLocators.SUCCESS_MESSAGE
    );

    await this.expectUtils.expectElementToContainText(
      message,
      expectedMessage,
      'Password change success message mismatch'
    );
  }

  // Verify password page heading
  public async verifyPageHeading(): Promise<void> {

    const heading = this.uiActions.getLocator(
      ChangePasswordPageLocators.PAGE_HEADING
    );

    await this.expectUtils.expectElementToContainText(
      heading,
      'Change Password',
      'Change password page heading mismatch'
    );
  }
}
