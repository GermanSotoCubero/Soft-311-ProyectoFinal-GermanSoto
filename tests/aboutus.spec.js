const { test, expect } = require('@playwright/test');
const AboutUs = require('../pages/AboutUs');

// TC003 — About Us: la URL contiene /about [POSITIVO]
test('TC003 - About Us page loads correctly', async ({ page }) => {

    const about = new AboutUs(page);

    await about.openAbout();

    await expect(page).toHaveURL(/about/);
});
