import { Locator, Page } from '@playwright/test';

export class Header {
    readonly page: Page;
    readonly signInButton: Locator

    constructor(page: Page) {
        this.page = page;
        this.signInButton = page.locator('.ubs-header-sing-in-img').first();
    }

    async clickSignIn(): Promise<void> {
        await this.signInButton.waitFor({ state: 'visible', timeout: 15000 });
        await this.signInButton.click();
    }
}