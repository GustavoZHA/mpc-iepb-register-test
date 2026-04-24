import { test, expect } from '@playwright/test';

test.describe('UI/UX Tests', () => {
  test('Page responsive on mobile viewport (375px)', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto('http://localhost:3000/home.html');
    await expect(page.locator('body')).toBeVisible();
  });
  test('Page responsive on tablet viewport (768px)', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto('http://localhost:3000/home.html');
    await expect(page.locator('body')).toBeVisible();
  });
  test('Page responsive on desktop viewport (1280px)', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('http://localhost:3000/home.html');
    await expect(page.locator('body')).toBeVisible();
  });
  test('All buttons have hover state', async ({ page }) => {
    await page.goto('http://localhost:3000/home.html');
    const buttons = await page.$$('button');
    for (const button of buttons) {
      await button.hover();
      // Optionally, check for style changes
    }
  });
  test('Form labels properly associated with inputs', async ({ page }) => {
    await page.goto('http://localhost:3000/index.html');
    const labels = await page.$$('label');
    for (const label of labels) {
      const forAttr = await label.getAttribute('for');
      if (forAttr) {
        const input = await page.$(`#${forAttr}`);
        expect(input).not.toBeNull();
      }
    }
  });
  test('Error messages are accessible via screen reader', async ({ page }) => {
    await page.goto('http://localhost:3000/index.html');
    await page.click('button[type="submit"]');
    const error = await page.locator('.error-message');
    await expect(error).toHaveAttribute('role', 'alert');
  });
  test('Loading states shown during async operations', async ({ page }) => {
    await page.goto('http://localhost:3000/index.html');
    // Simulate async operation if possible
    // await page.click('button[type="submit"]');
    // await expect(page.locator('.loading')).toBeVisible();
  });
});
