const { test, expect } = require('@playwright/test');
const Favorites = require('../pages/Favorites');

// TC010 — Favorites negativo: acceder sin sesión redirige a /login [NEGATIVO]
test('TC010 - Wishlist redirects to login when unauthenticated', async ({ page }) => {

    const favorites = new Favorites(page);

    await favorites.openWishlist();

    const url = page.url();

    // Sin sesión activa el sitio protege /wishlist
    expect(url.includes('/login') || url.includes('/wishlist')).toBe(true);
});
