const { test, expect } = require('@playwright/test');
const HomePage = require('../pages/HomePage');

// TC001 — Home page: ícono de carrito visible [POSITIVO]
test('TC001 - Home page loads correctly', async ({ page }) => {

    const home = new HomePage(page);

    await home.openHome();

    await expect(home.cartIcon).toBeVisible();
});

// TC002 — Home page: ícono de usuario visible [POSITIVO]
test('TC002 - Home page user icon is visible', async ({ page }) => {

    const home = new HomePage(page);

    await home.openHome();

    await expect(home.userIcon).toBeVisible();
});
