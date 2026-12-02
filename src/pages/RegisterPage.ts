import { UIActions } from '../actions/UIActions.js';
import { ExpectUtils } from '../assertions/ExpectUtils.js';
import { PageActions } from '../helper/actions/PageActions.js';
import { RegisterPageLocators } from '../locators/RegisterPageLocators.js';
import { AppRoutes } from '../support/constants/AppRoutes.js';
import { BasePage } from './BasePage.js';

export class RegisterPage extends BasePage {

  public async navigateToRegister(): Promise<void> {

    await this.pageActions.gotoURL(
      AppRoutes.REGISTER,
      'Register Page'
    );
  }

  public async enterFirstName(firstName: string): Promise<void> {

    this.log.info("first name entered");
    await this.uiActions.fill(
      RegisterPageLocators.FIRST_NAME,
      firstName

    );
  }

  public async enterLastName(lastName: string): Promise<void> {
    this.log.info("last name entered");
    await this.uiActions.fill(
      RegisterPageLocators.LAST_NAME,
      lastName
    );
  }

  public async enterEmail(email: string): Promise<void> {
    this.log.info("email entered");
    await this.uiActions.fill(
      RegisterPageLocators.EMAIL,
      email
    );
  }

  public async enterTelephone(telephone: string): Promise<void> {
    this.log.info("telephone entered");
    await this.uiActions.fill(
      RegisterPageLocators.TELEPHONE,
      telephone
    );
  }

  public async enterPassword(password: string): Promise<void> {
    this.log.info("password entered");
    await this.uiActions.fill(
      RegisterPageLocators.PASSWORD,
      password
    );
  }

  public async confirmPassword(password: string): Promise<void> {
    this.log.info(" confirm password entered");
    await this.uiActions.fill(
      RegisterPageLocators.CONFIRM_PASSWORD,
      password
    );
  }

  public async clickContinue(): Promise<void> {
    this.log.info("Login button clicked");
    await this.uiActions.click(
      RegisterPageLocators.CONTINUE_BUTTON
    );
  }

  public async verifyRegistrationSuccess(expectedText: string): Promise<void> {

    const heading = this.uiActions.getLocator(
      RegisterPageLocators.SUCCESS_HEADING,
      'Registration Success Heading'
    );

    await this.expectUtils.expectElementToContainText(
      heading,
      expectedText,
      'Registration success message did not match'
    );
  }

  public async verifyRegistrationError(expectedMessage: string): Promise<void> {

    const error = this.uiActions.getLocator(
      RegisterPageLocators.ALERT_MESSAGE,
      'Registration Error'
    );

    await this.expectUtils.expectElementToContainText(
      error,
      expectedMessage,
      'Registration error message did not match'
    );
  }
}