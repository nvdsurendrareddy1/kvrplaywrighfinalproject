import type { Locator } from '@playwright/test';
import { LocatorFactory } from '../locatorFactory/LocatorFactory.js';
import { PageActions } from '../helper/actions/PageActions.js';

export class CheckBoxActions {
  private locator!: Locator;
  private description!: string;

  constructor(private readonly actions: PageActions) { }

  public setCheckbox(selector: string | Locator, description: string): CheckBoxActions {
    this.locator = LocatorFactory.getLocator(this.actions.getPage(), selector);
    this.description = description;
    return this;
  }

  public async check(): Promise<void> {
    await this.locator.check();
  }

  public async uncheck(): Promise<void> {
    await this.locator.uncheck();
  }

  public async isChecked(): Promise<boolean> {
    return await this.locator.isChecked();
  }
}