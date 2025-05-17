// playwright-hypeburner-newsletter.spec.js
// Automates newsletter signup on hypeburner.com using Playwright/Firefox
import { test, expect } from '@playwright/test';

test('Subscribe to Hypeburner newsletter', async ({ page }) => {
  await page.goto('https://hypeburner.com');
  // Wait for the newsletter form to appear (adjust selector as needed)
  const emailSelector = 'input[type="email"]';
  await page.waitForSelector(emailSelector, { timeout: 10000 });
  await page.fill(emailSelector, 'hashimwarren+playwright@gmail.com');
  // Try to find the submit button (adjust selector as needed)
  const submitSelector = 'form button[type="submit"], form input[type="submit"]';
  await page.click(submitSelector);
  // Optionally, check for a success message (adjust selector as needed)
  // await expect(page.locator('text=Thank you')).toBeVisible();
});
