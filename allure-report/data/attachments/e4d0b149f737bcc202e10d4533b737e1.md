# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: specs\InvalidLogin.spec.ts >> Login Validation with Invalid Credentials >> Should show error message for invalid credentials
- Location: tests\specs\InvalidLogin.spec.ts:6:5

# Error details

```
Error: Function not implemented.
```

# Test source

```ts
  1  | import type { PageActions } from '../helper/actions/PageActions.js';
  2  | import { UIActions } from '../actions/UIActions.js';
  3  | import { ExpectUtils } from '../assertions/ExpectUtils.js';
  4  | import { AssertUtils } from '../assertions/AssertUtils.js';
  5  | import * as allure from 'allure-js-commons';
  6  | import { ContentType } from 'allure-js-commons';
  7  | import { Logger } from 'winston';
  8  | 
  9  | 
  10 | export abstract class BasePage {
  11 |     protected readonly pageActions: PageActions;
  12 |     protected readonly uiActions: UIActions;
  13 |     protected readonly expectUtils: ExpectUtils;
  14 |     protected readonly assertUtils: AssertUtils;
  15 |     protected readonly log: Logger;
  16 | 
  17 |     constructor(protected actions: PageActions, scope: string) {
  18 |         this.pageActions = actions;
  19 |         this.uiActions = new UIActions(actions);
  20 |         this.expectUtils = new ExpectUtils(actions);
  21 |         this.assertUtils = new AssertUtils();
  22 |         this.log = createLogger(scope);
  23 |     }
  24 | 
  25 |     /**
  26 |      * Wraps any page action or business flow inside a structured Allure step.
  27 |      */
  28 |     protected async step<T>(stepName: string, action: () => Promise<T>): Promise<T> {
  29 |         return await allure.step(stepName, async () => {
  30 |             return await action();
  31 |         });
  32 |     }
  33 | 
  34 |     /**
  35 |      * Logs a standalone informational step in the Allure report.
  36 |      */
  37 |     protected async logStep(message: string): Promise<void> {
  38 |         await allure.step(message, async () => { });
  39 |     }
  40 | 
  41 |     /**
  42 |      * Attaches JSON payloads (e.g., API responses or test data) to the Allure report.
  43 |      */
  44 |     protected async attachJson(name: string, data: unknown): Promise<void> {
  45 |         await allure.attachment(name, JSON.stringify(data, null, 2), ContentType.JSON);
  46 |     }
  47 | 
  48 |     /**
  49 |      * Attaches plain text logs to the Allure report.
  50 |      */
  51 |     protected async attachText(name: string, content: string): Promise<void> {
  52 |         await allure.attachment(name, content, ContentType.TEXT);
  53 |     }
  54 | }
  55 | 
  56 | 
  57 | 
  58 | 
  59 | function createLogger(scope: string): Logger {
> 60 |     throw new Error('Function not implemented.');
     |           ^ Error: Function not implemented.
  61 | }
  62 | /*import type { PageActions } from '../helper/actions/PageActions.js';
  63 | import { UIActions } from '../actions/UIActions.js';
  64 | import { ExpectUtils } from '../assertions/ExpectUtils.js';
  65 | import * as allure from 'allure-js-commons';
  66 | 
  67 | export abstract class BasePage {
  68 |     protected readonly pageActions: PageActions;
  69 |     protected readonly uiActions: UIActions;
  70 |     protected readonly expectUtils: ExpectUtils;
  71 | 
  72 |     constructor(protected actions: PageActions) {
  73 |         this.pageActions = actions;
  74 |         this.uiActions = new UIActions(actions);
  75 |         this.expectUtils = new ExpectUtils(actions);
  76 |     }
  77 | }*/
```