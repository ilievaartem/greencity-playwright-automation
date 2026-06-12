import { Locator, Page } from '@playwright/test';
import { BaseComponent } from './base.component';

export class NewsCardComponent extends BaseComponent {
    readonly title: Locator;
    readonly editButton: Locator;

    constructor(page: Page, root: Locator) {
        super(page, root);
        this.title = this.root.locator('.title-list.word-wrap'); 
        this.editButton = this.root.locator('button:has-text("Edit")');
    }
}