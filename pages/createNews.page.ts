import { Page, Locator } from '@playwright/test';
import { BasePage } from './base.page';

export class CreateNewsPage extends BasePage {
    readonly titleInput: Locator;
    readonly contentInput: Locator;
    readonly tags: Locator;
    readonly previewButton: Locator;
    readonly publishButton: Locator;
    readonly previewTitle: Locator;
    readonly previewContent: Locator;

    constructor(page: Page) {
        super(page);
        this.titleInput = page.locator('textarea[formcontrolname="title"]');
        this.contentInput = page.locator('.ql-editor');
        this.tags = page.locator('.tags-select .tag-button');
        this.previewButton = page.locator('button.secondary-global-button:has-text("Preview")');
        // .getByRole('button', { name: /Переглянути/i });;
        this.publishButton = page.locator('button[type="submit"]');
        this.previewTitle = page.locator('.news-title.word-wrap');
        this.previewContent = page.locator('.news-text');
    }

    async fillNewsForm(title: string, content: string, tagIndex: number = 0): Promise<void> {
        await this.titleInput.fill(title);
        await this.contentInput.click();
        await this.contentInput.pressSequentially(content);       
        await this.tags.nth(tagIndex).click();
    }
}