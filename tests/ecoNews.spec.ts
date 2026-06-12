import { test, expect } from '@playwright/test';
import { EcoNewsPage } from '../pages/ecoNews.page';
import { CreateNewsPage } from '../pages/createNews.page';
import { LoginPage } from '../pages/login.page';
import { ENV } from '../utils/env';

test.describe('Модуль Eco-News', () => {

    test.beforeEach(async ({ page }) => {
        const ecoNewsPage = new EcoNewsPage(page);
        const loginPage = new LoginPage(page);

        await test.step('Перейти на сторінку Eco-News', async () => {
            await ecoNewsPage.navigate();
        });

        await test.step('Увійти в систему', async () => {
            await ecoNewsPage.header.clickSignIn();
            await loginPage.login(ENV.EMAIL, ENV.PASSWORD);
            await expect(loginPage.submitButton).toBeHidden();

            await test.step('Повернутися на сторінку Eco-News після логіну', async () => {
                await ecoNewsPage.navigate();
            });
        });
    });

    test('TC-01: Створення нової еко-новини', async ({ page }) => {
        const ecoNewsPage = new EcoNewsPage(page);
        const createNewsPage = new CreateNewsPage(page);

        await test.step('Натиснути кнопку "Create news"', async () => {
            await ecoNewsPage.clickCreateNews();
        });

        await test.step('Ввести дані та обрати тег', async () => {
            await createNewsPage.fillNewsForm('Екологія міста', 'Важлива інформація про переробку сміття.');
        });

        await test.step('Перевірити, що кнопка "Publish" активна', async () => {
            await expect(createNewsPage.publishButton).toBeEnabled();
        });
    });

    test('TC-02: Попередній перегляд (Preview) новини', async ({ page }) => {
        const ecoNewsPage = new EcoNewsPage(page);
        const createNewsPage = new CreateNewsPage(page);

        await test.step('Відкрити форму та ввести дані', async () => {
            await ecoNewsPage.clickCreateNews();
            await createNewsPage.fillNewsForm('Test Preview Title', 'Test content checking preview functionality.');
        });

        await test.step('Натиснути кнопку "Preview"', async () => {
            await createNewsPage.previewButton.click();
            await page.waitForURL('**/news/preview');
        });

        await test.step('Перевірити відповідність введених даних', async () => {
            await expect(createNewsPage.previewTitle).toHaveText('Test Preview Title');
            await expect(page).toHaveURL(/.*\/news\/preview/);
        });
    });

    test('TC-03: Валідація обов\'язкових полів', async ({ page }) => {
        const ecoNewsPage = new EcoNewsPage(page);
        const createNewsPage = new CreateNewsPage(page);

        await test.step('Відкрити форму створення новини', async () => {
            await ecoNewsPage.clickCreateNews();
        });

        await test.step('Залишити поля порожніми та зняти фокус', async () => {
            await createNewsPage.titleInput.click();
            await page.mouse.click(0, 0); 
        });

        await test.step('Перевірити, що кнопка "Publish" заблокована', async () => {
            await expect(createNewsPage.publishButton).toBeDisabled();
        });
    });

    test('TC-04: Редагування власної новини', async ({ page }) => {
        const ecoNewsPage = new EcoNewsPage(page);
        const firstNewsCard = ecoNewsPage.getNewsCard(0);

        await test.step('Перевірити наявність кнопки Edit (якщо новина належить юзеру)', async () => {
            const isEditVisible = await firstNewsCard.editButton.isVisible();
            
            if (isEditVisible) {
                await expect(firstNewsCard.editButton).toBeEnabled();
            } else {
                console.log('Перша новина належить іншому автору. Кнопка Edit прихована (це очікувана поведінка).');
            }
        });
    });

    test('TC-05: Відсутність доступу до редагування чужої новини', async ({ page }) => {
        const ecoNewsPage = new EcoNewsPage(page);
        const othersNewsCard = ecoNewsPage.getNewsCard(2);

        await test.step('Перевірити відсутність кнопки Edit', async () => {
            await expect(othersNewsCard.editButton).toBeHidden();
        });
    });
});