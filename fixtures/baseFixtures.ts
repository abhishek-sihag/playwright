import {test as base, Browser} from '@playwright/test';
import { AutoTestPage } from '../pages/AutoTestPage';

export type MyFixtures = {
    autotest : Browser;
    pracPage : AutoTestPage;
};


export const test = base.extend<MyFixtures> ({
    autotest : async ({browser}, use) => {
        const context = await browser.newContext();
        const page = await context.newPage(); 
        await page.goto('/');
        //await use(page);
    },

    pracPage : async ({page, request}, use) => {
        await page.goto('/');
        await use(new AutoTestPage(page, request));
    }
});

export {expect} from '@playwright/test';