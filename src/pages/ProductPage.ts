import { UIActions } from '../actions/UIActions.js';
import { ExpectUtils } from '../assertions/ExpectUtils.js';
import { PageActions } from '../helper/actions/PageActions.js';
import { ProductPageLocators } from '../locators/ProductPageLocators.js';
import { AppRoutes } from '../support/constants/AppRoutes.js';
import { BasePage } from './BasePage.js';

export class ProductPage extends BasePage {

  // Navigate to product details
  public async navigateToProduct(productId: string): Promise<void> {

    await this.pageActions.gotoURL(
      AppRoutes.productDetails(productId),
      'Product Details Page'
    );
  }

  // Verify product name
  public async verifyProductName(expectedName: string): Promise<void> {

    const productName = this.uiActions.getLocator(
      ProductPageLocators.PRODUCT_NAME,
      'Product Name'
    );

    await this.expectUtils.expectElementToHaveText(
      productName,
      expectedName,
      'Product name mismatch'
    );
  }

  // Verify product price visibility
  public async verifyProductPriceVisible(): Promise<void> {

    const price = this.uiActions.getLocator(
      ProductPageLocators.PRODUCT_PRICE,
      'Product Price'
    );

    await this.expectUtils.expectElementToBeVisible(
      price,
      'Product price is not visible'
    );
  }

  // Verify product image visibility
  public async verifyProductImageVisible(): Promise<void> {

    const image = this.uiActions.getLocator(
      ProductPageLocators.PRODUCT_IMAGE,
      'Product Image'
    );

    await this.expectUtils.expectElementToBeVisible(
      image,
      'Product image is not visible'
    );
  }

  // Change product quantity
  public async enterQuantity(quantity: number): Promise<void> {

    if (!Number.isInteger(quantity) || quantity < 1) {
      throw new Error('Product quantity must be a positive integer');
    }

    await this.uiActions.fill(
      ProductPageLocators.PRODUCT_QUANTITY,
      quantity.toString()
    );
  }

  // Add product to shopping cart
  public async clickAddToCart(): Promise<void> {

    await this.uiActions.click(
      ProductPageLocators.ADD_TO_CART_BUTTON
    );
  }

  // Add product to wishlist
  public async addToWishlist(): Promise<void> {

    await this.uiActions.click(
      ProductPageLocators.ADD_TO_WISHLIST_BUTTON
    );
  }

  // Add product to comparison
  public async addToCompare(): Promise<void> {

    await this.uiActions.click(
      ProductPageLocators.COMPARE_BUTTON
    );
  }

  // Verify product description
  public async verifyProductDescriptionVisible(): Promise<void> {

    const description = this.uiActions.getLocator(
      ProductPageLocators.PRODUCT_DESCRIPTION,
      'Product Description'
    );

    await this.expectUtils.expectElementToBeVisible(
      description,
      'Product description is not visible'
    );
  }
}
