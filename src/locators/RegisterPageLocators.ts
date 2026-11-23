export class RegisterPageLocators {

  // Personal information
  public static readonly FIRST_NAME = '#input-firstname';
  public static readonly LAST_NAME = '#input-lastname';
  public static readonly EMAIL = '#input-email';
  public static readonly TELEPHONE = '#input-telephone';

  // Password information
  public static readonly PASSWORD = '#input-password';
  public static readonly CONFIRM_PASSWORD = '#input-confirm';

  // Privacy policy and newsletter
  public static readonly PRIVACY_POLICY = 'input[name="agree"]';
  public static readonly NEWSLETTER_YES = 'input[name="newsletter"][value="1"]';
  public static readonly NEWSLETTER_NO = 'input[name="newsletter"][value="0"]';

  // Submit
  public static readonly CONTINUE_BUTTON = 'input[value="Continue"]';

  // Validation
  public static readonly ERROR_MESSAGE = '.text-danger';
  public static readonly ALERT_MESSAGE = '.alert';
  public static readonly SUCCESS_HEADING = '#content h1';
}