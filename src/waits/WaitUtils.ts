import type { Locator } from '@playwright/test';
import { PageActions } from '../helper/actions/PageActions.js';
import { LocatorFactory } from '../locatorFactory/LocatorFactory.js';

export class WaitUtils {
  private readonly actions: PageActions;

  constructor(actions: PageActions) {
    this.actions = actions;
  }

  public async waitForVisible(input: string | Locator, timeout = 10000): Promise<void> {
    const locator = LocatorFactory.getLocator(this.actions.getPage(), input);
    await locator.waitFor({ state: 'visible', timeout });
  }

  public async waitForHidden(input: string | Locator, timeout = 10000): Promise<void> {
    const locator = LocatorFactory.getLocator(this.actions.getPage(), input);
    await locator.waitFor({ state: 'hidden', timeout });
  }

  public async waitForAttached(input: string | Locator, timeout = 10000): Promise<void> {
    const locator = LocatorFactory.getLocator(this.actions.getPage(), input);
    await locator.waitFor({ state: 'attached', timeout });
  }

  public async waitForDetached(input: string | Locator, timeout = 10000): Promise<void> {
    const locator = LocatorFactory.getLocator(this.actions.getPage(), input);
    await locator.waitFor({ state: 'detached', timeout });
  }

  public async waitForLoadState(state: 'load' | 'domcontentloaded' | 'networkidle' = 'load'): Promise<void> {
    await this.actions.waitForLoadState(state);
  }

  public async waitForTimeout(milliseconds: number): Promise<void> {
    await this.actions.getPage().waitForTimeout(milliseconds);
  }

  public async waitUntil(condition: () => Promise<boolean>, timeoutMs = 10000, pollIntervalMs = 500): Promise<void> {
    const start = Date.now();

    while (Date.now() - start < timeoutMs) {
      if (await condition()) return;
      await this.actions.getPage().waitForTimeout(pollIntervalMs);
    }

    throw new Error(`Condition not met within ${timeoutMs}ms`);
  }
}