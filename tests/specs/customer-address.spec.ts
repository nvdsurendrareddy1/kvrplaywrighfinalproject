import { test, expect } from '../../src/customFixtures/PageFixture.js';
import { LoginTestData } from '../../src/test-data/LoginTestData.js';


test.describe('Customer Address Management', () => {

  test('should navigate to address book and add a new address', async ({
    actions,
    loginPage,
    myAccountPage,
    addressBookPage,
    addAddressPage,
    waitUtils,
    assertUtils
  }) => {

    // Navigate to login page
    await loginPage.navigateToLogin();

    // Enter valid credentials
    await loginPage.login(
      LoginTestData.VALID_USER.username,
      LoginTestData.VALID_USER.password
    );

    // Navigate to customer account
    //await myAccountPage.navigateToMyAccount();

    // Verify account dashboard
    await myAccountPage.verifyAccountHeading();

    // Navigate to address book
    await myAccountPage.clickAddressBook();
    await waitUtils.waitUntil(async () => actions.getPage().url().includes('route=account/address'));
    assertUtils.assertContains(
      actions.getPage().url(),
      'route=account/address',
      'Address book URL mismatch'
    );

    // Verify address book
    await addressBookPage.verifyPageHeading();

    // Navigate to add address
    await addressBookPage.clickAddAddress();

    // Verify add address page
    await addAddressPage.verifyPageHeading();

    // Fill address information
    await addAddressPage.addAddress(
      'Test',
      'Customer',
      '123 Automation Street',
      'Hyderabad',
      '500001',
      '99', // Example country ID: replace with verified ID
      '1500' // Example region ID: replace with verified ID
    );
  });
});
