const BasePage = require('./BasePage');

class AboutUs extends BasePage {

    constructor(page) {
        super(page);

        // Encabezado principal de la página /about
        this.heading = page.locator('h1, h2').first();
    }

    async openAbout() {
        await this.navigate('/about');
    }

}

module.exports = AboutUs;
