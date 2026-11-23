
export class ProductPageLocators {

  // Product information
  public static readonly PRODUCT_NAME = '#content h1';
  public static readonly PRODUCT_PRICE = '#content .price';
  public static readonly PRODUCT_DESCRIPTION = '#tab-description';
  public static readonly PRODUCT_IMAGE = '#content .thumbnails';

  // Product options
  public static readonly PRODUCT_QUANTITY = '#input-quantity';
  public static readonly PRODUCT_OPTIONS = '#product';

  // Product actions
  public static readonly ADD_TO_CART_BUTTON = '#button-cart';
  public static readonly ADD_TO_WISHLIST_BUTTON = 'button[data-original-title="Add to Wish List"]';
  public static readonly COMPARE_BUTTON = 'button[data-original-title="Compare this Product"]';

  // Product tabs
  public static readonly DESCRIPTION_TAB = 'a[href="#tab-description"]';
  public static readonly REVIEW_TAB = 'a[href="#tab-review"]';

  // Product alerts
  public static readonly SUCCESS_ALERT = '.alert-success';
  public static readonly ERROR_ALERT = '.alert-danger';
}
