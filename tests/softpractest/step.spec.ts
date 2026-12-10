import { Page} from '@playwright/test';
import { test, expect } from '../../src/fixtures/uiFixtures';

test.describe('Test', () => {
    test.beforeEach('Before each', async ({softPage}) => {
        await softPage.goto();
    });

    test('[STEPS_01] sort the prodicts @smoke', async ({softPage}) => {
        await softPage.productSortHightToLow();
    });

    test('[STEPS_02] verify the product max price slide afterwards @smoke', async ({softPage}) => {
        await softPage.productSortHightToLow();
        await softPage.productPriceVisible();
        await expect(softPage.productPrice.first()).toHaveText('$89.55');
    });

    test('[STEPS_03] rating visible on ui @smoke', async ({softPage}) => {
        await softPage.productSortHightToLow();
        await softPage.productPriceVisible();
        await expect(softPage.page.locator('[data-test="co2-rating-badge"]').first()).toBeVisible();
        await softPage.page.locator('[data-test="co2-rating-badge"]').first().hover();
        await expect(softPage.page.getByTitle('A = most environmentally friendly, E = higher environmental impact').first()).toBeVisible();
    });
});