import type { Locator } from '@playwright/test';
import { LocatorFactory } from '../locatorFactory/LocatorFactory.js';
import { PageActions } from '../helper/actions/PageActions.js';

export class UIElementActions {
  protected locator!: Locator;
  protected description!: string;

  constructor(protected readonly actions: PageActions) { }

  public getLocator(): Locator {
    return this.locator;
  }

  public getLocators(): Promise<Locator[]> {
    return LocatorFactory.getAllLocators(this.locator);
  }

  public setElement(selector: string | Locator, description: string): UIElementActions {
    this.locator = LocatorFactory.getLocator(this.actions.getPage(), selector);
    this.description = description;
    return this;
  }

  public setLocator(locator: Locator, description: string): UIElementActions {
    this.locator = locator;
    this.description = description;
    return this;
  }

  public async click(): Promise<void> {
    await this.locator.click();
  }

  public async hover(): Promise<void> {
    await this.locator.hover();
  }

  public async getText(): Promise<string> {
    return (await this.locator.textContent())?.trim() || '';
  }
}