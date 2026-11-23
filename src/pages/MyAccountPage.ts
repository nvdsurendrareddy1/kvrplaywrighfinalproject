import { UIActions } from '../actions/UIActions.js';
import { ExpectUtils } from '../assertions/ExpectUtils.js';
import { PageActions } from '../helper/actions/PageActions.js';
import { MyAccountPageLocators } from '../locators/MyAccountPageLocators.js';
import { AppRoutes } from '../support/constants/AppRoutes.js';
import { BasePage } from './BasePage.js';

export class MyAccountPage extends BasePage {



  // Navigate to customer account dashboard
  public async navigateToMyAccount(): Promise<void> {

    await this.pageActions.gotoURL(
      AppRoutes.ACCOUNT,
      'My Account Page'
    );
  }

  // Verify account dashboard heading
  public async verifyAccountHeading(): Promise<void> {

    const heading = this.uiActions.getLocator(
      MyAccountPageLocators.PAGE_HEADING,
      'My Account Heading'
    );

    await this.expectUtils.expectElementToContainText(
      heading,
      'My Account',
      'My Account heading is not displayed'
    );
  }

  // Navigate to edit account
  public async clickEditAccount(): Promise<void> {

    await this.uiActions.click(
      MyAccountPageLocators.EDIT_ACCOUNT_LINK
    );
  }

  // Navigate to change password
  public async clickChangePassword(): Promise<void> {

    await this.uiActions.click(
      MyAccountPageLocators.CHANGE_PASSWORD_LINK
    );
  }

  // Navigate to address book
  public async clickAddressBook(): Promise<void> {

    await this.uiActions.click(
      MyAccountPageLocators.ADDRESS_BOOK_LINK
    );
  }

  // Navigate to wishlist
  public async clickWishlist(): Promise<void> {

    await this.uiActions.click(
      MyAccountPageLocators.WISHLIST_LINK
    );
  }

  // Navigate to order history
  public async clickOrderHistory(): Promise<void> {

    await this.uiActions.click(
      MyAccountPageLocators.ORDER_HISTORY_LINK
    );
  }

  // Navigate to downloads
  public async clickDownloads(): Promise<void> {

    await this.uiActions.click(
      MyAccountPageLocators.DOWNLOADS_LINK
    );
  }

  // Navigate to returns
  public async clickReturns(): Promise<void> {

    await this.uiActions.click(
      MyAccountPageLocators.RETURNS_LINK
    );
  }

  // Navigate to transactions
  public async clickTransactions(): Promise<void> {

    await this.uiActions.click(
      MyAccountPageLocators.TRANSACTIONS_LINK
    );
  }

  // Navigate to newsletter settings
  public async clickNewsletter(): Promise<void> {

    await this.uiActions.click(
      MyAccountPageLocators.NEWSLETTER_LINK
    );
  }

  // Verify edit account link
  public async verifyEditAccountLinkVisible(): Promise<void> {

    const link = this.uiActions.getLocator(
      MyAccountPageLocators.EDIT_ACCOUNT_LINK
    );

    await this.expectUtils.expectElementToBeVisible(
      link,
      'Edit account link is not visible'
    );
  }
}
