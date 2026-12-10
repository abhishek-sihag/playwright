import {test as base, APIRequestContext} from '@playwright/test';
import { FakeApiClient } from '../../api/clients/FakeApiClient';
import { recordCalls, ApiCallLog } from '../helpers/ApiRecorder';

type ApiFix = {
    apiContext : APIRequestContext;
    fakeApi : FakeApiClient;
};

export const test = base.extend<ApiFix> ({
    apiContext : async ({ playwright }, use) => {
        const api = await playwright.request.newContext({
            baseURL: process.env.API_URL ?? 'https://fakestoreapi.com'
        });
        await use(api);
        await api.dispose();
    },

    fakeApi: async ({ apiContext }, use, testInfo) => {
        const calls: ApiCallLog[] = [];
        await use(new FakeApiClient(recordCalls(apiContext, calls)));

        const last = calls.at(-1);
        if (last) {
            await testInfo.attach('last-api-call', {
            body: JSON.stringify(last, null, 2),
            contentType: 'application/json',
    });
  }
},
});

export {expect} from '@playwright/test';