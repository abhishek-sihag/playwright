import {test as base, Browser, Page, request} from '@playwright/test';
import { SoftPracPage } from '../tests/softpractest/pages/SoftPracPage';
import { LoginPage } from '../tests/softpractest/pages/LoginPage';
import { config } from '../config/env';
import { AutoTestPage } from '../tests/autotestui/page/AutoTestPage';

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