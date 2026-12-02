import { UIActions } from '../actions/UIActions.js';
import { ExpectUtils } from '../assertions/ExpectUtils.js';
import { PageActions } from '../helper/actions/PageActions.js';
import { CategoryPageLocators } from '../locators/CategoryPageLocators.js';
import { AppRoutes } from '../support/constants/AppRoutes.js';
import { BasePage } from './BasePage.js';

export class CategoryPage extends BasePage {



  // Navigate to a category using its category path
  public async navigateToCategory(categoryPath: string): Promise<void> {

    await this.pageActions.gotoURL(
      AppRoutes.categoryProducts(categoryPath),
      'Category Page'
    );
  }

  // Verify category heading
  public async verifyCategoryHeading(expectedHeading: string): Promise<void> {

    const heading = this.uiActions.getLocator(
      CategoryPageLocators.CATEGORY_HEADING,
      'Category Heading'
    );

    await this.expectUtils.expectElementToHaveText(
      heading,
      expectedHeading,
      'Category heading mismatch'
    );
  }

  // Verify category products are displayed
  public async verifyProductsVisible(): Promise<void> {
    await this.expectUtils.expectAtLeastOneElementToBeVisible(
      this.uiActions.getLocator(CategoryPageLocators.PRODUCT_CONTAINER),
      'Category products are not visible'
    );
  }
  /* public async verifyProductsVisible(): Promise<void> {
 
     const products = this.uiActions.getLocator(
       CategoryPageLocators.PRODUCT_CONTAINER,
       'Category Products'
     );
 
     await this.expectUtils.expectElementToBeVisible(
       products,
       'Category products are not visible'
     );
   }*/

  // Get the number of products displayed
  public async getProductCount(): Promise<number> {

    return await this.uiActions.count(
      CategoryPageLocators.PRODUCT_CONTAINER
    );
  }

  // Sort category products
  public async sortProducts(sortValue: string): Promise<void> {

    await this.uiActions.selectOption(
      CategoryPageLocators.SORT_DROPDOWN,
      sortValue
    );
  }

  // Change the number of products displayed
  public async changeProductLimit(limitValue: string): Promise<void> {

    await this.uiActions.selectOption(
      CategoryPageLocators.LIMIT_DROPDOWN,
      limitValue
    );
  }

  // Verify sorting dropdown visibility
  public async verifySortingOptionVisible(): Promise<void> {

    const sorting = this.uiActions.getLocator(
      CategoryPageLocators.SORT_DROPDOWN,
      'Sorting Dropdown'
    );

    await this.expectUtils.expectElementToBeVisible(
      sorting,
      'Sorting dropdown is not visible'
    );
  }
}
