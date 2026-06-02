const BasePage = require('./BasePage');

class HomePage extends BasePage {

    constructor(page) {
        super(page);

        // Selectores confirmados para storedemo.testdino.com
        this.cartIcon  = page.locator("[data-testid='header-cart-icon']");
        this.userIcon  = page.locator("[data-testid='header-user-icon']");
        this.cartCount = page.locator("[data-testid='cart-count']");
    }

    async openHome() {
        await this.navigate('/');
    }

}

module.exports = HomePage;
