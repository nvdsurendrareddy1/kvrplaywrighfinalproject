import type { Locator } from '@playwright/test';
import { LocatorFactory } from '../locatorFactory/LocatorFactory.js';
import { PageActions } from '../helper/actions/PageActions.js';

export class EditBoxActions {
  private locator!: Locator;
  private description!: string;

  constructor(private readonly actions: PageActions) { }

  public setInput(input: string | Locator, description: string): EditBoxActions {
    this.locator = LocatorFactory.getLocator(this.actions.getPage(), input);
    this.description = description;
    return this;
  }

  public async fill(value: string): Promise<void> {
    await this.locator.fill(value);
  }

  public async type(text: string): Promise<void> {
    await this.locator.fill(text);
  }

  public async clear(): Promise<void> {
    await this.locator.fill('');
  }

  public async getValue(): Promise<string> {
    return await this.locator.inputValue();
  }
}