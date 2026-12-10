import { Locator, Page } from "@playwright/test";
import { BasePage } from "./base/BasePage";

export class SoftPracPage extends BasePage {

    readonly home : Locator;
    readonly contact : Locator;
    readonly boltCutter : Locator;
    readonly addToCart : Locator;
    readonly sort : Locator;
    readonly priceSliderMax : Locator;
    readonly productPrice : Locator;

    constructor(page: Page) {
        super(page);
        this.home = page.locator("a[data-test='nav-home']");
        this.contact = page.getByRole('link', {name: 'Contact'});
        this.boltCutter = page.getByText('Bolt Cutters');
        this.addToCart = page.getByText('Add to Cart');
        this.sort = page.locator('[data-test="sort"]');
        this.priceSliderMax = page.getByRole('slider', {name: 'ngx-slider-max'});
        this.productPrice = page.locator("[data-test='product-price']");
    }

    async goto() {
        await this.page.goto('https://practicesoftwaretesting.com/');
    }
    
    async clickHome() {
        await this.home.click();
    }

    async clickContact() {
        await this.contact.click();
    }

    async productSortHightToLow() {
        await this.sort.selectOption('Price (High - Low)');
        await this.productPrice.first().waitFor({state: 'visible'});
    }

    async productPriceVisible(): Promise<boolean> {
        return await this.productPrice.first().isVisible();
    }

    async getProductPriceVisible(): Promise<string | null> {
        return await this.productPrice.first().textContent();
    }

    async addBoltToCart() : Promise<string> {
        await this.boltCutter.click();
        await this.addToCart.click();
        return this.page.getByRole('alert').innerText();
    }

    async routeTest() {
        await this.page.route('**/products?page=1between=price,1,100&is_rental=false', async route => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json'
            });
        });
    }

    async slideMaxPrice() : Promise<string | null> {
        await this.priceSliderMax.focus();
        for(let i=0; i<10; i++) {
            await this.page.keyboard.press('ArrowRight');
        }
        return await this.priceSliderMax.getAttribute('aria-valuetext');
    }

    async brokenLinks() : Promise<number> {
        const urls = await this.page.getByRole('link').all();
        let bl = 0;
        for(let url of urls) {
            let link = await url.getAttribute('href');
            const status = (await this.page.request.get(link!, {failOnStatusCode: false})).status();
            if(status >= 400) {
                bl++;
            }
        }
        return bl;
    }
}