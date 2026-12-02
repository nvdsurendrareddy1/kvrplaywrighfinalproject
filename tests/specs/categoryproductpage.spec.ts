import { test, expect } from '../../src/customFixtures/PageFixture.js';

test.describe('Product Browsing', () => {

  test('should navigate to a category and view a product', async ({ actions, categoryPage, productPage, waitUtils }) => {

    // Navigate to category
    await categoryPage.navigateToCategory('20');
    await waitUtils.waitUntil(async () => actions.getPage().url().includes('route=product/category'));
    // Verify category products
    await categoryPage.verifyProductsVisible();

    // Navigate directly to product
    await productPage.navigateToProduct('40');

    // Verify product details
    await productPage.verifyProductPriceVisible();
    await productPage.verifyProductImageVisible();
  });
});
