import { UIActions } from '../actions/UIActions.js';
import { ExpectUtils } from '../assertions/ExpectUtils.js';
import { PageActions } from '../helper/actions/PageActions.js';
import { AddressBookPageLocators } from '../locators/AddressBookPageLocators.js';
import { AppRoutes } from '../support/constants/AppRoutes.js';
import { BasePage } from './BasePage.js';

export class AddressBookPage extends BasePage {


  // Navigate to address book
  public async navigateToAddressBook(): Promise<void> {

    await this.pageActions.gotoURL(
      AppRoutes.ADDRESS_BOOK,
      'Address Book Page'
    );
  }

  // Verify address book heading
  public async verifyPageHeading(): Promise<void> {

    const heading = this.uiActions.getLocator(
      AddressBookPageLocators.PAGE_HEADING
    );

    await this.expectUtils.expectElementToContainText(
      heading,
      'Address Book',
      'Address book heading mismatch'
    );
  }

  // Navigate to add address page
  public async clickAddAddress(): Promise<void> {

    await this.uiActions.click(
      AddressBookPageLocators.ADD_ADDRESS_BUTTON
    );
  }

  // Get number of saved addresses
  public async getAddressCount(): Promise<number> {

    return await this.uiActions.count(
      AddressBookPageLocators.ADDRESS_ROWS
    );
  }

  // Verify address list is visible
  public async verifyAddressListVisible(): Promise<void> {

    const addressList = this.uiActions.getLocator(
      AddressBookPageLocators.ADDRESS_LIST
    );

    await this.expectUtils.expectElementToBeVisible(
      addressList,
      'Address list is not visible'
    );
  }

  // Edit an existing address by its address ID
  public async editAddress(addressId: string): Promise<void> {

    await this.pageActions.gotoURL(
      AppRoutes.editAddress(addressId),
      `Edit Address ${addressId}`
    );
  }

  // Verify address update message
  public async verifySuccessMessage(
    expectedMessage: string
  ): Promise<void> {

    const message = this.uiActions.getLocator(
      AddressBookPageLocators.SUCCESS_MESSAGE
    );

    await this.expectUtils.expectElementToContainText(
      message,
      expectedMessage,
      'Address book success message mismatch'
    );
  }
}
