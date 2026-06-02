const BasePage = require('./BasePage');

class ContactUs extends BasePage {

    constructor(page) {
        super(page);

        // Selectores de la página /contact
        this.heading     = page.locator('h1, h2').first();
        this.nameInput   = page.locator('input[name="name"], [placeholder*="name"], [placeholder*="Name"]').first();
        this.emailInput  = page.locator('input[type="email"]').first();
        this.messageArea = page.locator('textarea').first();
        this.submitBtn   = page.locator('button[type="submit"]').first();
    }

    async openContact() {
        await this.navigate('/contact');
    }

}

module.exports = ContactUs;
