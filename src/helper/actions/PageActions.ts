//Generic class
import type { Page, BrowserContext } from "@playwright/test";
import { TIMEOUT } from 'node:dns';

export class PageActions {
    private page: Page;
    private readonly context: BrowserContext;

    constructor(page: Page, context: BrowserContext) {
        this.page = page;
        this.context = context;
    }

    public getPage(): Page {
        return this.page;
    }

    public getContext(): BrowserContext {
        return this.context;
    }

    public async gotoURL(url: string, description = "target URL"): Promise<void> {
        await this.page.goto(url);
    }

    public async waitForLoadState(state: 'load' | 'domcontentloaded' | 'networkidle' = 'load'): Promise<void> {
        await this.page.waitForLoadState(state);
    }
}