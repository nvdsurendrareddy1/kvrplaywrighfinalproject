export class AddressBookPageLocators {

  // Page heading
  public static readonly PAGE_HEADING = '#content h2';

  // Address list
  public static readonly ADDRESS_LIST = '#content .table-responsive';

  public static readonly ADDRESS_ROWS = '#content .table-responsive tbody tr';

  // Address actions
  public static readonly ADD_ADDRESS_BUTTON = 'a.btn-primary[href*="route=account/address/add"]';

  public static readonly EDIT_ADDRESS_BUTTON = 'a[href*="route=account/address/edit"]';

  public static readonly DELETE_ADDRESS_BUTTON = 'a[href*="route=account/address/delete"]';

  // Feedback messages
  public static readonly SUCCESS_MESSAGE = '.alert.alert-success';

  public static readonly ERROR_MESSAGE = '.alert.alert-danger';

  // Back button
  public static readonly BACK_BUTTON = 'a.btn-default';
}
