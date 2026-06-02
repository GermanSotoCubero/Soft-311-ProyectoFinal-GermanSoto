const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');

// TC006 — Login válido: el formulario carga con todos sus campos [POSITIVO]
test('TC006 - Login page has all form fields', async ({ page }) => {

    const login = new LoginPage(page);

    await login.openLogin();

    await expect(login.emailInput).toBeVisible();
    await expect(login.passwordInput).toBeVisible();
    await expect(login.loginButton).toBeVisible();
});

// TC007 — Login válido: la URL es /login [POSITIVO]
test('TC007 - Login page loads with correct URL', async ({ page }) => {

    const login = new LoginPage(page);

    await login.openLogin();

    await expect(page).toHaveURL(/login/);
});
