const BasePage = require('./BasePage');

class Favorites extends BasePage {

    constructor(page) {
        super(page);

        // Selectores wishlist — storedemo.testdino.com
        this.cartIcon = page.locator("[data-testid='header-cart-icon']");
        this.userIcon = page.locator("[data-testid='header-user-icon']");
    }

    async openWishlist() {
        await this.navigate('/wishlist');
    }

    async isRedirectedToLogin() {
        return this.page.url().includes('/login');
    }

    async isWishlistReached() {
        const url = this.page.url();
        return url.includes('/wishlist') || url.includes('/login');
    }

}

module.exports = Favorites;
