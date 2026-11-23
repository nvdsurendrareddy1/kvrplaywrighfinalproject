import { UIActions } from '../actions/UIActions.js';
import { ExpectUtils } from '../assertions/ExpectUtils.js';
import { PageActions } from '../helper/actions/PageActions.js';
import { EditAddressPageLocators } from '../locators/EditAddressPageLocators.js';
import { AppRoutes } from '../support/constants/AppRoutes.js';
import { BasePage } from './BasePage.js';

export class EditAddressPage extends BasePage {

  // Navigate to an existing address
  public async navigateToEditAddress(
    addressId: string
  ): Promise<void> {

    await this.pageActions.gotoURL(
      AppRoutes.editAddress(addressId),
      `Edit Address ${addressId}`
    );
  }

  // Update first name
  public async enterFirstName(firstName: string): Promise<void> {

    await this.uiActions.fill(
      EditAddressPageLocators.FIRST_NAME,
      firstName
    );
  }

  // Update last name
  public async enterLastName(lastName: string): Promise<void> {

    await this.uiActions.fill(
      EditAddressPageLocators.LAST_NAME,
      lastName
    );
  }

  // Update company
  public async enterCompany(company: string): Promise<void> {

    await this.uiActions.fill(
      EditAddressPageLocators.COMPANY,
      company
    );
  }

  // Update address line 1
  public async enterAddress1(address: string): Promise<void> {

    await this.uiActions.fill(
      EditAddressPageLocators.ADDRESS_1,
      address
    );
  }

  // Update address line 2
  public async enterAddress2(address: string): Promise<void> {

    await this.uiActions.fill(
      EditAddressPageLocators.ADDRESS_2,
      address
    );
  }

  // Update city
  public async enterCity(city: string): Promise<void> {

    await this.uiActions.fill(
      EditAddressPageLocators.CITY,
      city
    );
  }

  // Update postcode
  public async enterPostcode(postcode: string): Promise<void> {

    await this.uiActions.fill(
      EditAddressPageLocators.POSTCODE,
      postcode
    );
  }

  // Update country
  public async selectCountry(countryId: string): Promise<void> {

    await this.uiActions.selectOption(
      EditAddressPageLocators.COUNTRY,
      countryId
    );
  }

  // Update region
  public async selectRegion(regionId: string): Promise<void> {

    await this.uiActions.selectOption(
      EditAddressPageLocators.REGION,
      regionId
    );
  }

  // Mark address as default
  public async selectDefaultAddress(): Promise<void> {

    await this.uiActions.check(
      EditAddressPageLocators.DEFAULT_YES
    );
  }

  // Mark address as non-default
  public async selectNonDefaultAddress(): Promise<void> {

    await this.uiActions.check(
      EditAddressPageLocators.DEFAULT_NO
    );
  }

  // Submit address changes
  public async clickContinue(): Promise<void> {

    await this.uiActions.click(
      EditAddressPageLocators.CONTINUE_BUTTON
    );
  }

  // Update address information
  public async updateAddress(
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

  // Verify edit address heading
  public async verifyPageHeading(): Promise<void> {

    const heading = this.uiActions.getLocator(
      EditAddressPageLocators.PAGE_HEADING
    );

    await this.expectUtils.expectElementToContainText(
      heading,
      'Address',
      'Edit address page heading mismatch'
    );
  }

  // Verify successful update
  public async verifySuccessMessage(
    expectedMessage: string
  ): Promise<void> {

    const message = this.uiActions.getLocator(
      EditAddressPageLocators.SUCCESS_MESSAGE
    );

    await this.expectUtils.expectElementToContainText(
      message,
      expectedMessage,
      'Edit address success message mismatch'
    );
  }

  // Verify validation error
  public async verifyValidationError(
    expectedMessage: string
  ): Promise<void> {

    const error = this.uiActions.getLocator(
      EditAddressPageLocators.VALIDATION_ERROR
    );

    await this.expectUtils.expectElementToContainText(
      error,
      expectedMessage,
      'Edit address validation message mismatch'
    );
  }
}
