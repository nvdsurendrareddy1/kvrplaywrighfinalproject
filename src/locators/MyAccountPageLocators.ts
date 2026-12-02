export class MyAccountPageLocators {

  // Account dashboard heading
  public static readonly PAGE_HEADING = '//h2[normalize-space()="My Account"]';

  // Account information links
  public static readonly EDIT_ACCOUNT_LINK = 'a[href*="route=account/edit"]';

  public static readonly CHANGE_PASSWORD_LINK = 'a[href*="route=account/password"]';

  public static readonly ADDRESS_BOOK_LINK = '//a[normalize-space()="Address Book"]';
  //public static readonly ADDRESS_BOOK_LINK = 'a[href*="route=account/address"]';

  public static readonly WISHLIST_LINK = 'a[href*="route=account/wishlist"]';

  // Order information links
  public static readonly ORDER_HISTORY_LINK = 'a[href*="route=account/order"]';

  public static readonly DOWNLOADS_LINK = 'a[href*="route=account/download"]';

  public static readonly RETURNS_LINK = 'a[href*="route=account/return"]';

  public static readonly TRANSACTIONS_LINK = 'a[href*="route=account/transaction"]';

  // Newsletter
  public static readonly NEWSLETTER_LINK = 'a[href*="route=account/newsletter"]';

  // Logout
  public static readonly LOGOUT_LINK = 'a[href*="route=account/logout"]';
}
