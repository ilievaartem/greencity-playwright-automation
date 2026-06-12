import * as dotenv from 'dotenv';

dotenv.config();

export const ENV = {
    BASE_URL: process.env.BASE_URL || 'https://www.greencity.cx.ua/#/greenCity',
    HEADLESS: process.env.HEADLESS === 'true',
    RETRIES: process.env.RETRIES ? parseInt(process.env.RETRIES, 10) : 0,
    TIMEOUT: process.env.TIMEOUT ? parseInt(process.env.TIMEOUT, 10) : 3000,
    EMAIL: process.env.USER_EMAIL || '',
    PASSWORD: process.env.USER_PASSWORD || '',
};