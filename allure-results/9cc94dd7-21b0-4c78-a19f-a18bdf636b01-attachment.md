# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: specs\ValidLogin.spec.ts >> Login Validation @auth @regression >> Should display My Account Page for valid credentials
- Location: tests\specs\ValidLogin.spec.ts:6:5

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /.*accnt/
Received string:  "https://tutorialsninja.com/demo/index.php?route=account/account"
Timeout: 5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    14 × locator resolved to <html dir="ltr" lang="en">…</html>
       - unexpected value "https://tutorialsninja.com/demo/index.php?route=account/account"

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
  - button " 2 item(s) - $2,404.00"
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
- heading "My Account" [level=2]
- list:
  - listitem:
    - link "Edit your account information":
      - /url: https://tutorialsninja.com/demo/index.php?route=account/edit
  - listitem:
    - link "Change your password":
      - /url: https://tutorialsninja.com/demo/index.php?route=account/password
  - listitem:
    - link "Modify your address book entries":
      - /url: https://tutorialsninja.com/demo/index.php?route=account/address
  - listitem:
    - link "Modify your wish list":
      - /url: https://tutorialsninja.com/demo/index.php?route=account/wishlist
- heading "My Orders" [level=2]
- list:
  - listitem:
    - link "View your order history":
      - /url: https://tutorialsninja.com/demo/index.php?route=account/order
  - listitem:
    - link "Downloads":
      - /url: https://tutorialsninja.com/demo/index.php?route=account/download
  - listitem:
    - link "Your Reward Points":
      - /url: https://tutorialsninja.com/demo/index.php?route=account/reward
  - listitem:
    - link "View your return requests":
      - /url: https://tutorialsninja.com/demo/index.php?route=account/return
  - listitem:
    - link "Your Transactions":
      - /url: https://tutorialsninja.com/demo/index.php?route=account/transaction
  - listitem:
    - link "Recurring payments":
      - /url: https://tutorialsninja.com/demo/index.php?route=account/recurring
- heading "My Affiliate Account" [level=2]
- list:
  - listitem:
    - link "Register for an affiliate account":
      - /url: https://tutorialsninja.com/demo/index.php?route=account/affiliate/add
- heading "Newsletter" [level=2]
- list:
  - listitem:
    - link "Subscribe / unsubscribe to newsletter":
      - /url: https://tutorialsninja.com/demo/index.php?route=account/newsletter
- complementary:
  - link "My Account":
    - /url: https://tutorialsninja.com/demo/index.php?route=account/account
  - link "Edit Account":
    - /url: https://tutorialsninja.com/demo/index.php?route=account/edit
  - link "Password":
    - /url: https://tutorialsninja.com/demo/index.php?route=account/password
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
  - link "Logout":
    - /url: https://tutorialsninja.com/demo/index.php?route=account/logout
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
  1  | import { test, expect } from '../../src/customFixtures/PageFixture.js';
  2  | import { LoginTestData } from '../../src/test-data/LoginTestData.js';
  3  | import { LoginPageLocators } from '../../src/locators/LoginPageLocators.js';
  4  | 
  5  | test.describe('Login Validation @auth @regression', () => {
  6  |     test("Should display My Account Page for valid credentials", async ({ loginPage, waitUtils, page }) => {
  7  |         await loginPage.navigateToLogin();
  8  |         await loginPage.login(LoginTestData.VALID_USER.username, LoginTestData.VALID_USER.password);
  9  |         await waitUtils.waitForVisible(LoginPageLocators.MY_ACCOUNT_HEADING);
  10 | 
  11 |         // 1. Using ExpectUtils (Async, auto-retrying UI assertions)
  12 |         const headingLocator = page.locator(LoginPageLocators.MY_ACCOUNT_HEADING);
  13 |         await expect(headingLocator, 'My Account heading should be visible').toBeVisible();
  14 |         await expect(headingLocator).toHaveText('My Account');
> 15 |         await expect(page).toHaveURL(/.*accnt/);
     |                            ^ Error: expect(page).toHaveURL(expected) failed
  16 | 
  17 |         // 2. Additional Playwright assertions
  18 |         const currentUrl = page.url();
  19 |         expect(currentUrl, 'URL should contain account path').toContain('account');
  20 | 
  21 |         const isLoggedIn = true; // Example boolean check
  22 |         expect(isLoggedIn, 'User session flag should be true').toBe(true);
  23 |     });
  24 | });
  25 | 
  26 | 
  27 | 
```