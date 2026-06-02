const BasePage = require('./BasePage');

class ProductsPage extends BasePage {

    constructor(page) {
        super(page);

        // En storedemo.testdino.com los productos se renderizan como listitem
        this.products    = page.getByRole('listitem');
        this.searchInput = page.getByLabel('Search products...');
    }

    async openProducts() {
        await this.navigate('/products');
    }

    async searchFor(query) {
        await this.searchInput.fill(query);
        await this.page.keyboard.press('Enter');
        await this.page.waitForLoadState('networkidle');
    }

}

module.exports = ProductsPage;
