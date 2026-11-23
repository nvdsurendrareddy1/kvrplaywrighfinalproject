import type { Locator, Page } from '@playwright/test';
import { selectors } from '@playwright/test';

export class LocatorFactory {
  public static getLocator(page: Page, input: string | Locator): Locator {
    return typeof input === 'string' ? page.locator(input) : input;
  }

  public static getLocatorByTestId(
    page: Page,
    testId: string | RegExp,
    attributeName?: string
  ): Locator {
    if (attributeName) {
      selectors.setTestIdAttribute(attributeName);
    }
    return page.getByTestId(testId);
  }

  public static getLocatorByText(page: Page, text: string | RegExp): Locator {
    return page.getByText(text);
  }

  public static getLocatorByLabel(page: Page, text: string | RegExp): Locator {
    return page.getByLabel(text);
  }

  public static getLocatorByPlaceholder(page: Page, text: string | RegExp): Locator {
    return page.getByPlaceholder(text);
  }

  public static getLocatorByTitle(page: Page, text: string | RegExp): Locator {
    return page.getByTitle(text);
  }

  public static getLocatorByAltText(page: Page, text: string | RegExp): Locator {
    return page.getByAltText(text);
  }

  public static getAllLocators(locator: Locator): Promise<Locator[]> {
    return locator.all();
  }
}
