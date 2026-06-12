import { Locator, Page } from "@playwright/test";
import { BasePage } from "./base.page";
import { Header } from "../components/Header";
import { NewsCardComponent } from "../components/newsCard.component";

export class EcoNewsPage extends BasePage {
    readonly header: Header;
    readonly CreateNewsButton: Locator;
    readonly newsList: Locator;

    constructor(page: Page) {
        super(page);
        this.header = new Header(page);
        this.CreateNewsButton = page.locator('#create-button');
        this.newsList = page.locator('li.gallery-view-li'); 
    }

    async navigate(): Promise<void> {
        await this.page.goto('https://www.greencity.cx.ua/#/greenCity/news', { waitUntil: 'domcontentloaded' });
    }

    async clickCreateNews(): Promise<void> {
        await this.CreateNewsButton.click();
    }

    getNewsCard(index: number): NewsCardComponent {
        return new NewsCardComponent(this.page, this.newsList.nth(index));
    }
}