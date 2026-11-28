import {test as base, Browser, Page, request} from '@playwright/test';
import { SoftPracPage } from '../tests/softpractest/pages/SoftPracPage';
import { LoginPage } from '../tests/softpractest/pages/LoginPage';

type MyFixtures = {
    softPage : SoftPracPage;
    loginPage: LoginPage;
}

export const test = base.extend<MyFixtures> ({
    softPage : async ({page}, use) => {
        await use(new SoftPracPage(page));
    },

    loginPage: async ({page}, use) => {
        await use(new LoginPage(page));
    }
});

export {expect} from '@playwright/test';