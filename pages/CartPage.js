const BasePage = require('./BasePage');

class CartPage extends BasePage {

    constructor(page) {
        super(page);

        // Selectores confirmados — storedemo.testdino.com
        this.cartIcon  = page.locator("[data-testid='header-cart-icon']");
        this.cartCount = page.locator("[data-testid='cart-count']");
    }

    async openCart() {
        await this.navigate('/cart');
    }

    async getCartItemCount() {
        const items = this.page.getByRole('listitem');
        return await items.count();
    }

    async isCartEmpty() {
        const content = await this.page.content();
        return (
            content.toLowerCase().includes('empty') ||
            content.toLowerCase().includes('no items') ||
            await this.getCartItemCount() === 0
        );
    }

    async getCartBadgeValue() {
        const badge = this.cartCount;
        if (await badge.isVisible()) {
            return await badge.innerText();
        }
        return '0';
    }

}

module.exports = CartPage;
