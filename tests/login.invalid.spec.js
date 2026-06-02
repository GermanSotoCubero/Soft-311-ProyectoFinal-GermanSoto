const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');

// TC011 — Login inválido: contraseña incorrecta no redirige [NEGATIVO]
test('TC011 - Invalid login stays on login page', async ({ page }) => {

    const login = new LoginPage(page);

    await login.openLogin();

    await login.login('noexiste@fake-domain-xyz.com', 'WrongPassword123');

    await page.waitForTimeout(2000);

    const staysOnLogin = page.url().includes('/login');
    const formStillVisible = await login.emailInput.isVisible();

    expect(staysOnLogin || formStillVisible).toBe(true);
});

// TC012 — Login inválido: email mal formado [NEGATIVO]
test('TC012 - Login with malformed email is rejected', async ({ page }) => {

    const login = new LoginPage(page);

    await login.openLogin();

    await login.login('esto-no-es-un-email', 'CualquierPass123');

    await page.waitForTimeout(1500);

    const formStillVisible = await login.emailInput.isVisible();
    const staysOnLogin = page.url().includes('/login');

    expect(formStillVisible || staysOnLogin).toBe(true);
});

// TC013 — Login inválido: campos vacíos no redirigen [NEGATIVO]
test('TC013 - Empty fields do not allow login', async ({ page }) => {

    const login = new LoginPage(page);

    await login.openLogin();

    await login.loginButton.click();

    await page.waitForTimeout(1500);

    const formStillVisible = await login.emailInput.isVisible();
    const staysOnLogin = page.url().includes('/login');

    expect(formStillVisible || staysOnLogin).toBe(true);
});
