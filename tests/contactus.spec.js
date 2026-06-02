const { test, expect } = require('@playwright/test');
const ContactUs = require('../pages/ContactUs');

// TC004 — Contact Us: la URL contiene /contact [POSITIVO]
test('TC004 - Contact Us page loads correctly', async ({ page }) => {

    const contact = new ContactUs(page);

    await contact.openContact();

    await expect(page).toHaveURL(/contact/);
});
