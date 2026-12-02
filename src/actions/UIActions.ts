<<<<<<< HEAD
// Generic File
// No Hardcode values

import type { Locator } from '@playwright/test';
import { PageActions } from '../helper/actions/PageActions.js';
import { LocatorFactory } from '../locatorFactory/LocatorFactory.js';

export class UIActions {
=======
import type { Page, Locator } from "@playwright/test";
import { PageActions } from '../helper/actions/PageActions.js';

export class UIActions {

>>>>>>> branch
  constructor(private readonly actions: PageActions) { }

  public async navigateTo(url: string): Promise<void> {
    await this.actions.gotoURL(url);
<<<<<<< HEAD
  }

  public getLocator(selector: string, description?: string): Locator {
    return LocatorFactory.getLocator(this.actions.getPage(), selector);
  }

  public getLocatorByTestId(testId: string | RegExp, attributeName?: string): Locator {
    return LocatorFactory.getLocatorByTestId(this.actions.getPage(), testId, attributeName);
  }

  public getLocatorByText(text: string | RegExp): Locator {
    return LocatorFactory.getLocatorByText(this.actions.getPage(), text);
  }

  public getLocatorByLabel(text: string | RegExp): Locator {
    return LocatorFactory.getLocatorByLabel(this.actions.getPage(), text);
  }

  public getLocatorByPlaceholder(text: string | RegExp): Locator {
    return LocatorFactory.getLocatorByPlaceholder(this.actions.getPage(), text);
  }

  public getLocatorByTitle(text: string | RegExp): Locator {
    return LocatorFactory.getLocatorByTitle(this.actions.getPage(), text);
  }

  public getLocatorByAltText(text: string | RegExp): Locator {
    return LocatorFactory.getLocatorByAltText(this.actions.getPage(), text);
  }

  public async click(selector: string): Promise<void> {
    await this.getLocator(selector).click();
  }

  public async fill(selector: string, value: string): Promise<void> {
    await this.getLocator(selector).fill(value);
  }

  public async getText(selector: string): Promise<string> {
    return (await this.getLocator(selector).innerText()).trim()
  }

  public async selectOption(selector: string, value: string): Promise<void> {
    await this.getLocator(selector).selectOption(value);
  }

  public async check(selector: string): Promise<void> {
    await this.getLocator(selector).check();
  }

  public async uncheck(selector: string): Promise<void> {
    await this.getLocator(selector).uncheck();
  }

  public async isVisible(selector: string): Promise<boolean> {
    return this.getLocator(selector).isVisible()
  }

  public async getAttribute(selector: string, attributeName: string): Promise<string | null> {
    return this.getLocator(selector).getAttribute(attributeName);
  }

  public async count(selector: string): Promise<number> {
    return this.getLocator(selector).count()
  }

  public async hover(selector: string): Promise<void> {
    await this.getLocator(selector).hover();
  }

  public async press(selector: string, key: string): Promise<void> {
    await this.getLocator(selector).press(key);
  }

  public async clear(selector: string): Promise<void> {
    await this.getLocator(selector).clear();
  }
}





/*import type { Page, Locator } from "@playwright/test";

export class UIActions {

  constructor(private readonly page: Page,) {}

  public async navigateTo(url: string): Promise<void> {
    await this.page.goto(url, { waitUntil: 'load' });
=======
>>>>>>> branch
  }

  public getLocator(selector: string, description?: string): Locator {
    return this.actions.getPage().locator(selector);
  }

  public async click(selector: string): Promise<void> {
    const locator = this.getLocator(selector);
    await locator.click();
  }

  public async fill(selector: string, value: string): Promise<void> {
    const locator = this.getLocator(selector);
    await locator.fill(value);
  }

  public async getText(selector: string): Promise<string> {
<<<<<<< HEAD
    const locator = await this.getLocator(selector);
=======
    const locator = this.getLocator(selector);
>>>>>>> branch
    return await locator.textContent() || '';
  }

  public async selectOption(selector: string, value: string): Promise<void> {
<<<<<<< HEAD
    (await this.getLocator(selector)).selectOption(value);
  }

  public async check(selector: string): Promise<void> {
    (await this.getLocator(selector)).check();
  }

  public async uncheck(selector: string): Promise<void> {
    (await this.getLocator(selector)).uncheck();
  }
}*/
=======
    (this.getLocator(selector)).selectOption(value);
  }

  public async check(selector: string): Promise<void> {
    (this.getLocator(selector)).check();
  }

  public async uncheck(selector: string): Promise<void> {
    (this.getLocator(selector)).uncheck();
  }


}
>>>>>>> branch
