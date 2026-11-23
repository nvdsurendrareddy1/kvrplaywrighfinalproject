import { AddAddressPageLocators } from '../locators/AddAddressPageLocators.js';
import { AppRoutes } from '../support/constants/AppRoutes.js';
import { BasePage } from './BasePage.js';

export class AddAddressPage extends BasePage {


  // Navigate to add address page
  public async navigateToAddAddress(): Promise<void> {

    await this.pageActions.gotoURL(
      AppRoutes.ADD_ADDRESS,
      'Add Address Page'
    );
  }

  // Enter first name
  public async enterFirstName(firstName: string): Promise<void> {

    await this.uiActions.fill(
      AddAddressPageLocators.FIRST_NAME,
      firstName
    );
  }

  // Enter last name
  public async enterLastName(lastName: string): Promise<void> {

    await this.uiActions.fill(
      AddAddressPageLocators.LAST_NAME,
      lastName
    );
  }

  // Enter company
  public async enterCompany(company: string): Promise<void> {

    await this.uiActions.fill(
      AddAddressPageLocators.COMPANY,
      company
    );
  }

  // Enter address line 1
  public async enterAddress1(address: string): Promise<void> {

    await this.uiActions.fill(
      AddAddressPageLocators.ADDRESS_1,
      address
    );
  }

  // Enter address line 2
  public async enterAddress2(address: string): Promise<void> {

    await this.uiActions.fill(
      AddAddressPageLocators.ADDRESS_2,
      address
    );
  }

  // Enter city
  public async enterCity(city: string): Promise<void> {

    await this.uiActions.fill(
      AddAddressPageLocators.CITY,
      city
    );
  }

  // Enter postcode
  public async enterPostcode(postcode: string): Promise<void> {

    await this.uiActions.fill(
      AddAddressPageLocators.POSTCODE,
      postcode
    );
  }

  // Select country
  public async selectCountry(countryId: string): Promise<void> {

    await this.uiActions.selectOption(
      AddAddressPageLocators.COUNTRY,
      countryId
    );
  }

  // Select region/state
  public async selectRegion(regionId: string): Promise<void> {

    await this.uiActions.selectOption(
      AddAddressPageLocators.REGION,
      regionId
    );
  }

  // Mark address as default
  public async selectDefaultAddress(): Promise<void> {

    await this.uiActions.check(
      AddAddressPageLocators.DEFAULT_YES
    );
  }

  // Mark address as non-default
  public async selectNonDefaultAddress(): Promise<void> {

    await this.uiActions.check(
      AddAddressPageLocators.DEFAULT_NO
    );
  }

  // Submit address form
  public async clickContinue(): Promise<void> {

    await this.uiActions.click(
      AddAddressPageLocators.CONTINUE_BUTTON
    );
  }

  // Add a complete address
  public async addAddress(
    firstName: string,
    lastName: string,
    address1: string,
    city: string,
    postcode: string,
    countryId: string,
    regionId: string
  ): Promise<void> {

    await this.enterFirstName(firstName);
    await this.enterLastName(lastName);
    await this.enterAddress1(address1);
    await this.enterCity(city);
    await this.enterPostcode(postcode);

    await this.selectCountry(countryId);
    await this.selectRegion(regionId);

    await this.clickContinue();
  }

  // Verify page heading
  public async verifyPageHeading(): Promise<void> {

    const heading = this.uiActions.getLocator(
      AddAddressPageLocators.PAGE_HEADING
    );

    await this.expectUtils.expectElementToContainText(
      heading,
      'Add Address',
      'Add address page heading mismatch'
    );
  }

  // Verify successful address creation
  public async verifySuccessMessage(
    expectedMessage: string
  ): Promise<void> {

    const message = this.uiActions.getLocator(
      AddAddressPageLocators.SUCCESS_MESSAGE
    );

    await this.expectUtils.expectElementToContainText(
      message,
      expectedMessage,
      'Add address success message mismatch'
    );
  }

  // Verify form validation message
  public async verifyValidationError(
    expectedMessage: string
  ): Promise<void> {

    const message = this.uiActions.getLocator(
      AddAddressPageLocators.ERROR_MESSAGE
    );

    await this.expectUtils.expectElementToContainText(
      message,
      expectedMessage,
      'Address validation message mismatch'
    );
  }
}
