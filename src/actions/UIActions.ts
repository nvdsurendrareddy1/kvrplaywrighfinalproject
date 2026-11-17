// Generic File
// No Hardcode values
import type { Page, Locator } from "@playwright/test";


export class UIActions {
  constructor(private readonly page: Page) {}

  public async navigateTo(url: string): Promise<void> {
    await this.page.goto(url, {waitUntil: 'load'});
  }

  public async getLocator(selector: string, description?: string): Promise<Locator> {
    return this.page.locator(selector);
  }

  public async click(selector: string): Promise<void> {
    const locator = await this.getLocator(selector);
    await locator.click();
  }

  public async fill(selector: string, value: string): Promise<void> {
    const locator = await this.getLocator(selector);
    await locator.fill(value);
  }

 public async getText(selector: string): Promise<string> {
    const locator = await this.getLocator(selector);
    return await locator.textContent() || '';
  }

  public async selectOption(selector: string, value: string): Promise<void>{
    (await this.getLocator(selector)).selectOption(value);
  }

  public async check(selector: string): Promise<void>{
    (await this.getLocator(selector)).check();
  }

  public async uncheck(selector: string): Promise<void>{
    (await this.getLocator(selector)).uncheck();
  }

  
}
