import type { Browser, BrowserContext, Page } from '@playwright/test';

export interface PageFixtureType {
    browser: Browser;
    context: BrowserContext;
    page: Page;
}
// shared fixture reference
export let pageFixture: PageFixtureType | undefined;

//Intialize or update the fixture
export function setPageFixture(fixture: PageFixtureType): void {
    pageFixture = fixture;
}