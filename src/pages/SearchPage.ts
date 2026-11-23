import { UIActions } from '../actions/UIActions.js';
import { ExpectUtils } from '../assertions/ExpectUtils.js';
import { PageActions } from '../helper/actions/PageActions.js';
import { SearchPageLocators } from '../locators/SearchPageLocators.js';
import { AppRoutes } from '../support/constants/AppRoutes.js';
import { BasePage } from './BasePage.js';

export class SearchPage extends BasePage {

  public async navigateToSearch(): Promise<void> {

    await this.pageActions.gotoURL(
      AppRoutes.SEARCH,
      'Search Page'
    );
  }

  public async searchProduct(productName: string): Promise<void> {

    await this.uiActions.fill(
      SearchPageLocators.SEARCH_INPUT,
      productName
    );

    await this.uiActions.click(
      SearchPageLocators.SEARCH_BUTTON
    );
  }

  public async verifySearchResultsVisible(): Promise<void> {

    const results = this.uiActions.getLocator(
      SearchPageLocators.PRODUCT_RESULTS,
      'Search Results'
    );

    await this.expectUtils.expectElementToBeVisible(
      results,
      'Search results are not visible'
    );
  }

  public async verifyNoResultsMessage(expectedMessage: string): Promise<void> {

    const message = this.uiActions.getLocator(
      SearchPageLocators.NO_RESULTS_MESSAGE,
      'No Results Message'
    );

    await this.expectUtils.expectElementToContainText(
      message,
      expectedMessage,
      'No results message did not match'
    );
  }
}