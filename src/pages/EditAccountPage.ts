import { UIActions } from '../actions/UIActions.js';
import { ExpectUtils } from '../assertions/ExpectUtils.js';
import { PageActions } from '../helper/actions/PageActions.js';
import { EditAccountPageLocators } from '../locators/EditAccountPageLocators.js';
import { AppRoutes } from '../support/constants/AppRoutes.js';
import { BasePage } from './BasePage.js';

export class EditAccountPage extends BasePage {

  // Navigate to edit account page
  public async navigateToEditAccount(): Promise<void> {

    await this.pageActions.gotoURL(
      AppRoutes.EDIT_ACCOUNT,
      'Edit Account Page'
    );
  }

  // Update first name
  public async enterFirstName(firstName: string): Promise<void> {

    await this.uiActions.fill(
      EditAccountPageLocators.FIRST_NAME,
      firstName
    );
  }

  // Update last name
  public async enterLastName(lastName: string): Promise<void> {

    await this.uiActions.fill(
      EditAccountPageLocators.LAST_NAME,
      lastName
    );
  }

  // Update email
  public async enterEmail(email: string): Promise<void> {

    await this.uiActions.fill(
      EditAccountPageLocators.EMAIL,
      email
    );
  }

  // Update telephone
  public async enterTelephone(telephone: string): Promise<void> {

    await this.uiActions.fill(
      EditAccountPageLocators.TELEPHONE,
      telephone
    );
  }

  // Submit account changes
  public async clickContinue(): Promise<void> {

    await this.uiActions.click(
      EditAccountPageLocators.CONTINUE_BUTTON
    );
  }

  // Update all personal information
  public async updateAccount(
    firstName: string,
    lastName: string,
    email: string,
    telephone: string
  ): Promise<void> {

    await this.enterFirstName(firstName);
    await this.enterLastName(lastName);
    await this.enterEmail(email);
    await this.enterTelephone(telephone);

    await this.clickContinue();
  }

  // Verify successful account update
  public async verifySuccessMessage(
    expectedMessage: string
  ): Promise<void> {

    const message = this.uiActions.getLocator(
      EditAccountPageLocators.SUCCESS_MESSAGE
    );

    await this.expectUtils.expectElementToContainText(
      message,
      expectedMessage,
      'Account update success message mismatch'
    );
  }

  // Verify page heading
  public async verifyPageHeading(): Promise<void> {

    const heading = this.uiActions.getLocator(
      EditAccountPageLocators.PAGE_HEADING
    );

    await this.expectUtils.expectElementToContainText(
      heading,
      'My Account Information',
      'Edit account page heading mismatch'
    );
  }
}
