const BasePage = require('./BasePage');

class LoginPage extends BasePage {

    constructor(page) {
        super(page);

        // Selectores confirmados — data-testid del sitio real
        this.emailInput    = page.locator("[data-testid='login-email-input']");
        this.passwordInput = page.locator("[data-testid='login-password-input']");
        this.loginButton   = page.locator("[data-testid='login-submit-button']");
    }

    async openLogin() {
        await this.navigate('/login');
    }

    async login(email, password) {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
        await this.page.waitForLoadState('networkidle');
    }

}

module.exports = LoginPage;
