// POM, PAGE OBJECT CLASS for LOGIN PAGE

import { Page, Locator } from '@playwright/test'; 

// If we export class, then if needed we can impot it to any other tests 
// Class name (see line below), can be diff than file name 
export class HomePage { 
    private readonly page: Page;
    private readonly productsList:Promise<Array<Locator>>;
    // private readonly productListLocator: string;
    private readonly addToCartButton: Locator;
    private readonly cartLink: Locator;
    
    constructor(page: Page) {
        this.page = page;

        // CSS selector targetting all product links under the product cards
        this.productsList = this.page.locator('div#tbodyid div.card h4.card-title a').all();

        // 'Add to cart' button (exact match using text)
        this.addToCartButton = this.page.locator('a:has-text("Add to cart")');

        // Cart link in the top menu
        this.cartLink = this.page.locator('#cartur');

    }

    // Method to add specific product to cart
    async addProductToCart(productName: string): Promise<void> {
        const productElements = this.productsList;

        for (const product of await productElements) {
            const name = await product.textContent();

            if (name?.trim() === productName) {
                await product.click();
                break;
            }
        }

        // Handle alert/dialog/popup after clicking 'Add to cart'
        this.page.once('dialog', async dialog => {
            if (dialog.message().includes("added")) {
                await dialog.accept();
            }
        });

        await this.addToCartButton.click();
    }

    // Method to navigate to the cart
    async gotoCart() {
        await this.cartLink.click();
    }

}