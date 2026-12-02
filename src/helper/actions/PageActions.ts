//Generic class

import type { BrowserContext, Frame, Page } from '@playwright/test';


export class PageActions {
    private page: Page;

    constructor(
        page: Page,
        private readonly context: BrowserContext,

    ) {
        this.page = page;
    }

    public getPage(): Page {
        return this.page;
    }

    public getContext(): BrowserContext {
        return this.context;
    }



    public async gotoURL(url: string, description = 'target URL'): Promise<void> {

        await this.page.goto(url, { waitUntil: 'load' });

    }

    public async switchToDefaultPage(): Promise<void> {

        const defaultPage = this.context.pages()[0];

        if (!defaultPage) {
            throw new Error('No pages found in context');
        }

        await defaultPage.bringToFront();
        this.page = defaultPage;


    }

    public async switchToLastOpenedPage(): Promise<void> {

        const pages = this.context.pages();
        const lastPage = pages[pages.length - 1];

        if (!lastPage || pages.length <= 1) {
            throw new Error('No additional pages to switch to');
        }

        await lastPage.bringToFront();
        this.page = lastPage;


    }

    public getFrameByIndex(index: number): Frame {


        const frame = this.page.frames()[index];

        if (!frame) {
            throw new Error(`Frame at index ${index} not found`);
        }

        return frame;
    }

    public async closeCurrentTab(): Promise<void> {

        await this.page.close();

    }

    public async resizeWindow(width: number, height: number): Promise<void> {

        await this.page.setViewportSize({ width, height });

    }

    public async waitForLoadState(
        state: 'load' | 'domcontentloaded' | 'networkidle' = 'load'
    ): Promise<void> {

        await this.page.waitForLoadState(state);

    }
}





/*import type { Page, BrowserContext } from "@playwright/test";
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
<<<<<<< HEAD
}*/
=======
}
>>>>>>> branch
