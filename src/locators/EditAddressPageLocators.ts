
export class EditAddressPageLocators {

  // Personal information
  public static readonly FIRST_NAME = '#input-firstname';

  public static readonly LAST_NAME = '#input-lastname';

  // Address information
  public static readonly COMPANY = '#input-company';

  public static readonly ADDRESS_1 = '#input-address-1';

  public static readonly ADDRESS_2 = '#input-address-2';

  public static readonly CITY = '#input-city';

  public static readonly POSTCODE = '#input-postcode';

  // Country and region
  public static readonly COUNTRY = '#input-country';

  public static readonly REGION = '#input-zone';

  // Default address
  public static readonly DEFAULT_YES = 'input[name="default"][value="1"]';

  public static readonly DEFAULT_NO = 'input[name="default"][value="0"]';

  // Form buttons
  public static readonly CONTINUE_BUTTON = 'input[type="submit"][value="Continue"]';

  public static readonly BACK_BUTTON = 'a.btn-default';

  // Feedback
  public static readonly SUCCESS_MESSAGE = '.alert.alert-success';

  public static readonly ERROR_MESSAGE = '.alert.alert-danger';

  public static readonly VALIDATION_ERROR = '.text-danger';

  // Page heading
  public static readonly PAGE_HEADING = '#content h1';
}
