import { Page, Locator } from '@playwright/test';

export class CartPage {

    readonly page: Page;

    readonly cartLink :Locator;

    readonly checkoutButton: Locator

    readonly continueShoppingButton :Locator;


    constructor(page: Page) {
        this.page = page;
        this.cartLink = page.locator('[data-test="shopping-cart-link"]');
        this.checkoutButton = page.getByRole('button', { name: 'checkout' })
        this.continueShoppingButton = page.getByRole('button', { name: 'continue-shopping' })


    }


    async cartOpen(){


        this.cartLink.click();
    
    }
    async checkout() {

        this.checkoutButton.click();

        



    }
}