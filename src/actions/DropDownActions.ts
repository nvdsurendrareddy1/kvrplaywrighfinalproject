import type { Locator } from '@playwright/test';
import { LocatorFactory } from '../locatorFactory/LocatorFactory.js';
import { PageActions } from '../helper/actions/PageActions.js';

export class DropDownActions {
  private locator!: Locator;
  private description!: string;

  constructor(private readonly actions: PageActions) { }

  public setDropdown(selector: string | Locator, description: string): DropDownActions {
    this.locator = LocatorFactory.getLocator(this.actions.getPage(), selector);
    this.description = description;
    return this;
  }

  public async selectByValue(value: string): Promise<void> {
    await this.locator.selectOption({ value });
  }

  public async selectByLabel(label: string): Promise<void> {
    await this.locator.selectOption({ label });
  }

  public async getSelectedValue(): Promise<string> {
    return await this.locator.inputValue();
  }
}