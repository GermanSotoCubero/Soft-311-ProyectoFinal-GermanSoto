const { test, expect } = require('@playwright/test');
const CartPage = require('../pages/CartPage');
const HomePage = require('../pages/HomePage');

// TC008 — Cart: el ícono del carrito está visible en el header [POSITIVO]
test('TC008 - Cart icon is visible in header', async ({ page }) => {

    const home = new HomePage(page);

    await home.openHome();

    await expect(home.cartIcon).toBeVisible();
});

// TC009 — Cart negativo: el carrito sin artículos está vacío [NEGATIVO]
test('TC009 - Empty cart shows empty state', async ({ page }) => {

    const cart = new CartPage(page);

    await cart.openCart();

    const isEmpty = await cart.isCartEmpty();

    expect(isEmpty).toBe(true);
});
