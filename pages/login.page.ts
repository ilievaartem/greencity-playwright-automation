import { Locator, Page } from '@playwright/test';
import { BasePage } from './base.page';

export class LoginPage extends BasePage {
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly submitButton: Locator;
    
    constructor(page: Page) {
        super(page);
        this.emailInput = page.locator('#email');
        this.passwordInput = page.locator('#password');
        this.submitButton = page.locator('button[type="submit"].greenStyle');   
    }

    async login(email: string, password: string): Promise<void> {
        await this.emailInput.clear();
        await this.passwordInput.clear();

       await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        
        await this.submitButton.waitFor({ state: 'visible' });
        
        await this.submitButton.click({ force: false });
    }
}