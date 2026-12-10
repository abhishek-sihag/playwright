import {test as base} from '@playwright/test';
import { SoftPracPage } from '../pages/SoftPracPage';
import { LoginPage } from '../pages/LoginPage';
import { AutoTestPage } from '../pages/AutoTestPage';

type MyFixtures = {
    softPage : SoftPracPage;
    loginPage: LoginPage;
    autoTestPage : AutoTestPage;
}

export const test = base.extend<MyFixtures> ({
    softPage : async ({page}, use) => {
        await use(new SoftPracPage(page));
    },

    loginPage: async ({page}, use) => {
        await use(new LoginPage(page));
    },

    autoTestPage: async ({page, request}, use) => {
        await use(new AutoTestPage(page, request));
    }
});

export {expect} from '@playwright/test';