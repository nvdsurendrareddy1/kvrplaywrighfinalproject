# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: specs\customer-address.spec.ts >> Customer Address Management >> should navigate to address book and add a new address
- Location: tests\specs\customer-address.spec.ts:7:3

# Error details

```
Error: My Account heading is not displayed

expect(locator).toContainText(expected) failed

Locator: locator('//h2[normalize-space()="My Account"]')
Expected substring: "My Account"
Timeout: 5000ms
Error: element(s) not found

Call log:
  - My Account heading is not displayed locator('//h2[normalize-space()="My Account"]') with timeout 5000ms
  - waiting for locator('//h2[normalize-space()="My Account"]')

```

```yaml
- navigation:
  - button "$ Currency ":
    - strong: $
    - text: Currency 
  - list:
    - listitem:
      - link "":
        - /url: https://tutorialsninja.com/demo/index.php?route=information/contact
      - text: "123456789"
    - listitem:
      - link " My Account":
        - /url: https://tutorialsninja.com/demo/index.php?route=account/account
    - listitem:
      - link " Wish List (0)":
        - /url: https://tutorialsninja.com/demo/index.php?route=account/wishlist
    - listitem:
      - link " Shopping Cart":
        - /url: https://tutorialsninja.com/demo/index.php?route=checkout/cart
    - listitem:
      - link " Checkout":
        - /url: https://tutorialsninja.com/demo/index.php?route=checkout/checkout
- banner:
  - heading "Qafox.com" [level=1]:
    - link "Qafox.com":
      - /url: https://tutorialsninja.com/demo/index.php?route=common/home
  - textbox "Search"
  - button ""
  - button " 0 item(s) - $0.00"
- navigation:
  - list:
    - listitem:
      - link "Desktops":
        - /url: https://tutorialsninja.com/demo/index.php?route=product/category&path=20
    - listitem:
      - link "Laptops & Notebooks":
        - /url: https://tutorialsninja.com/demo/index.php?route=product/category&path=18
    - listitem:
      - link "Components":
        - /url: https://tutorialsninja.com/demo/index.php?route=product/category&path=25
    - listitem:
      - link "Tablets":
        - /url: https://tutorialsninja.com/demo/index.php?route=product/category&path=57
    - listitem:
      - link "Software":
        - /url: https://tutorialsninja.com/demo/index.php?route=product/category&path=17
    - listitem:
      - link "Phones & PDAs":
        - /url: https://tutorialsninja.com/demo/index.php?route=product/category&path=24
    - listitem:
      - link "Cameras":
        - /url: https://tutorialsninja.com/demo/index.php?route=product/category&path=33
    - listitem:
      - link "MP3 Players":
        - /url: https://tutorialsninja.com/demo/index.php?route=product/category&path=34
- list:
  - listitem:
    - link "":
      - /url: https://tutorialsninja.com/demo/index.php?route=common/home
  - listitem:
    - link "Account":
      - /url: https://tutorialsninja.com/demo/index.php?route=account/account
  - listitem:
    - link "Login":
      - /url: https://tutorialsninja.com/demo/index.php?route=account/login
- text: " Warning: Your account has exceeded allowed number of login attempts. Please try again in 1 hour."
- heading "New Customer" [level=2]
- paragraph:
  - strong: Register Account
- paragraph: By creating an account you will be able to shop faster, be up to date on an order's status, and keep track of the orders you have previously made.
- link "Continue":
  - /url: https://tutorialsninja.com/demo/index.php?route=account/register
- heading "Returning Customer" [level=2]
- paragraph:
  - strong: I am a returning customer
- text: E-Mail Address
- textbox "E-Mail Address": testingtestig@gmail.com
- text: Password
- textbox "Password": testing
- link "Forgotten Password":
  - /url: https://tutorialsninja.com/demo/index.php?route=account/forgotten
- button "Login"
- complementary:
  - link "Login":
    - /url: https://tutorialsninja.com/demo/index.php?route=account/login
  - link "Register":
    - /url: https://tutorialsninja.com/demo/index.php?route=account/register
  - link "Forgotten Password":
    - /url: https://tutorialsninja.com/demo/index.php?route=account/forgotten
  - link "My Account":
    - /url: https://tutorialsninja.com/demo/index.php?route=account/account
  - link "Address Book":
    - /url: https://tutorialsninja.com/demo/index.php?route=account/address
  - link "Wish List":
    - /url: https://tutorialsninja.com/demo/index.php?route=account/wishlist
  - link "Order History":
    - /url: https://tutorialsninja.com/demo/index.php?route=account/order
  - link "Downloads":
    - /url: https://tutorialsninja.com/demo/index.php?route=account/download
  - link "Recurring payments":
    - /url: https://tutorialsninja.com/demo/index.php?route=account/recurring
  - link "Reward Points":
    - /url: https://tutorialsninja.com/demo/index.php?route=account/reward
  - link "Returns":
    - /url: https://tutorialsninja.com/demo/index.php?route=account/return
  - link "Transactions":
    - /url: https://tutorialsninja.com/demo/index.php?route=account/transaction
  - link "Newsletter":
    - /url: https://tutorialsninja.com/demo/index.php?route=account/newsletter
- contentinfo:
  - heading "Information" [level=5]
  - list:
    - listitem:
      - link "About Us":
        - /url: https://tutorialsninja.com/demo/index.php?route=information/information&information_id=4
    - listitem:
      - link "Delivery Information":
        - /url: https://tutorialsninja.com/demo/index.php?route=information/information&information_id=6
    - listitem:
      - link "Privacy Policy":
        - /url: https://tutorialsninja.com/demo/index.php?route=information/information&information_id=3
    - listitem:
      - link "Terms & Conditions":
        - /url: https://tutorialsninja.com/demo/index.php?route=information/information&information_id=5
  - heading "Customer Service" [level=5]
  - list:
    - listitem:
      - link "Contact Us":
        - /url: https://tutorialsninja.com/demo/index.php?route=information/contact
    - listitem:
      - link "Returns":
        - /url: https://tutorialsninja.com/demo/index.php?route=account/return/add
    - listitem:
      - link "Site Map":
        - /url: https://tutorialsninja.com/demo/index.php?route=information/sitemap
  - heading "Extras" [level=5]
  - list:
    - listitem:
      - link "Brands":
        - /url: https://tutorialsninja.com/demo/index.php?route=product/manufacturer
    - listitem:
      - link "Gift Certificates":
        - /url: https://tutorialsninja.com/demo/index.php?route=account/voucher
    - listitem:
      - link "Affiliate":
        - /url: https://tutorialsninja.com/demo/index.php?route=affiliate/login
    - listitem:
      - link "Specials":
        - /url: https://tutorialsninja.com/demo/index.php?route=product/special
  - heading "My Account" [level=5]
  - list:
    - listitem:
      - link "My Account":
        - /url: https://tutorialsninja.com/demo/index.php?route=account/account
    - listitem:
      - link "Order History":
        - /url: https://tutorialsninja.com/demo/index.php?route=account/order
    - listitem:
      - link "Wish List":
        - /url: https://tutorialsninja.com/demo/index.php?route=account/wishlist
    - listitem:
      - link "Newsletter":
        - /url: https://tutorialsninja.com/demo/index.php?route=account/newsletter
  - separator
  - paragraph:
    - text: Powered By
    - link "OpenCart":
      - /url: http://www.opencart.com
    - text: Qafox.com © 2026
```

# Test source

```ts
  1   | import type { Locator } from '@playwright/test';
  2   | import { expect } from '@playwright/test';
  3   | import { PageActions } from '../helper/actions/PageActions.js';
  4   | 
  5   | 
  6   | export class ExpectUtils {
  7   | 
  8   |     constructor(private readonly actions: PageActions) { }
  9   | 
  10  |     private logAssertion(message: string): void {
  11  |     }
  12  | 
  13  |     // Verify element visibility
  14  |     public async expectElementToBeVisible(
  15  |         locator: Locator,
  16  |         message = 'Expected element to be visible'
  17  |     ): Promise<void> {
  18  |         this.logAssertion(message);
  19  |         await expect(locator, message).toBeVisible();
  20  |     }
  21  | 
  22  |     // Verify exact text
  23  |     public async expectElementToHaveText(
  24  |         locator: Locator,
  25  |         expected: string,
  26  |         message = 'Text did not match'
  27  |     ): Promise<void> {
  28  |         this.logAssertion(message);
  29  |         await expect(locator, message).toHaveText(expected);
  30  |     }
  31  | 
  32  |     // Verify partial text
  33  |     public async expectElementToContainText(
  34  |         locator: Locator,
  35  |         expected: string,
  36  |         message = 'Text did not contain expected value'
  37  |     ): Promise<void> {
  38  |         this.logAssertion(message);
> 39  |         await expect(locator, message).toContainText(expected);
      |                                        ^ Error: My Account heading is not displayed
  40  |     }
  41  | 
  42  |     // Verify current URL
  43  |     public async expectPageToHaveURL(
  44  |         expected: string | RegExp,
  45  |         message = 'Page URL did not match'
  46  |     ): Promise<void> {
  47  |         this.logAssertion(message);
  48  |         await expect(this.actions.getPage(), message).toHaveURL(expected);
  49  |     }
  50  | 
  51  |     // Verify page title
  52  |     public async expectPageToHaveTitle(
  53  |         expected: RegExp,
  54  |         message = 'Page title did not match'
  55  |     ): Promise<void> {
  56  |         this.logAssertion(message);
  57  |         await expect(this.actions.getPage(), message).toHaveTitle(expected);
  58  |     }
  59  | 
  60  |     // Verify HTML attribute
  61  |     public async expectElementToHaveAttribute(
  62  |         locator: Locator,
  63  |         attributeName: string,
  64  |         expectedValue: string,
  65  |         message = 'Element attribute did not match'
  66  |     ): Promise<void> {
  67  |         this.logAssertion(message);
  68  |         await expect(locator, message).toHaveAttribute(
  69  |             attributeName,
  70  |             expectedValue
  71  |         );
  72  |     }
  73  | 
  74  |     // Verify element is hidden
  75  |     public async expectElementToBeHidden(
  76  |         locator: Locator,
  77  |         message = 'Expected element to be hidden'
  78  |     ): Promise<void> {
  79  |         this.logAssertion(message);
  80  |         await expect(locator, message).toBeHidden();
  81  |     }
  82  | 
  83  |     // Verify element is enabled
  84  |     public async expectElementToBeEnabled(
  85  |         locator: Locator,
  86  |         message = 'Expected element to be enabled'
  87  |     ): Promise<void> {
  88  |         this.logAssertion(message);
  89  |         await expect(locator, message).toBeEnabled();
  90  |     }
  91  | 
  92  |     // Verify element is disabled
  93  |     public async expectElementToBeDisabled(
  94  |         locator: Locator,
  95  |         message = 'Expected element to be disabled'
  96  |     ): Promise<void> {
  97  |         this.logAssertion(message);
  98  |         await expect(locator, message).toBeDisabled();
  99  |     }
  100 | 
  101 |     // Verify checkbox is checked
  102 |     public async expectElementToBeChecked(
  103 |         locator: Locator,
  104 |         message = 'Expected element to be checked'
  105 |     ): Promise<void> {
  106 |         this.logAssertion(message);
  107 |         await expect(locator, message).toBeChecked();
  108 |     }
  109 | 
  110 |     // Verify checkbox is unchecked
  111 |     public async expectElementNotToBeChecked(
  112 |         locator: Locator,
  113 |         message = 'Expected element not to be checked'
  114 |     ): Promise<void> {
  115 |         this.logAssertion(message);
  116 |         await expect(locator, message).not.toBeChecked();
  117 |     }
  118 | 
  119 |     // Verify element count
  120 |     public async expectElementCount(
  121 |         locator: Locator,
  122 |         expectedCount: number,
  123 |         message = 'Element count did not match'
  124 |     ): Promise<void> {
  125 |         this.logAssertion(message);
  126 |         await expect(locator, message).toHaveCount(expectedCount);
  127 |     }
  128 | 
  129 |     // Verify at least one matching element is visible
  130 |     public async expectAtLeastOneElementToBeVisible(
  131 |         locator: Locator,
  132 |         message = 'Expected at least one matching element to be visible'
  133 |     ): Promise<void> {
  134 |         this.logAssertion(message);
  135 |         await expect(locator.first(), message).toBeVisible();
  136 |     }
  137 | 
  138 |     public async expectElementCountToBeGreaterThan(
  139 |         locator: Locator,
```