const { test, expect } = require('@playwright/test');
const ProductsPage = require('../pages/ProductsPage');

// TC005 — Products: el catálogo muestra artículos [POSITIVO]
test('TC005 - Products page shows items', async ({ page }) => {

    const products = new ProductsPage(page);

    await products.openProducts();

    await expect(products.products.first()).toBeVisible();
});
