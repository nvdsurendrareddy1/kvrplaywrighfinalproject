import type { Page, Locator } from "@playwright/test";
import { PageActions } from '../helper/actions/PageActions.js';

export class UIActions {

  constructor(private readonly actions: PageActions) { }

  public async navigateTo(url: string): Promise<void> {
    await this.actions.gotoURL(url);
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
    const locator = this.getLocator(selector);
    return await locator.textContent() || '';
  }

  public async selectOption(selector: string, value: string): Promise<void> {
    (this.getLocator(selector)).selectOption(value);
  }

  public async check(selector: string): Promise<void> {
    (this.getLocator(selector)).check();
  }

  public async uncheck(selector: string): Promise<void> {
    (this.getLocator(selector)).uncheck();
  }


}
