import { test, expect } from '@playwright/test';

test.describe('View/Query Page', () => {
  test('Load view page', async ({ page }) => {
    // 1. Load view page
    await page.goto('http://localhost:3000/ver.html');
    await expect(page.locator('input[type="search"]')).toBeVisible();
  });

  test('Search with valid member name', async ({ page }) => {
    // 2. Search with valid member name
    await page.goto('http://localhost:3000/ver.html');
    await page.fill('input[type="search"]', 'Test');
    await expect(page.locator('.buscador-lista')).toBeVisible();
  });

  test('Search with partial name', async ({ page }) => {
    // 3. Search with partial name
    await page.goto('http://localhost:3000/ver.html');
    await page.fill('input[type="search"]', 'Te');
    await expect(page.locator('.buscador-lista')).toBeVisible();
  });

  test('Search with no results', async ({ page }) => {
    // 4. Search with no results
    await page.goto('http://localhost:3000/ver.html');
    await page.fill('input[type="search"]', 'NoMatch');
    await expect(page.locator('.buscador-lista .sin-resultados')).toBeVisible();
  });

  test('Click on search result', async ({ page }) => {
    // 5. Click on search result
    await page.goto('http://localhost:3000/ver.html');
    await page.fill('input[type="search"]', 'Test');
    await page.click('.buscador-lista .item');
    await expect(page.locator('.member-details')).toBeVisible();
  });

  test('Clear search input', async ({ page }) => {
    // 6. Clear search input
    await page.goto('http://localhost:3000/ver.html');
    await page.fill('input[type="search"]', 'Test');
    await page.fill('input[type="search"]', '');
    await expect(page.locator('.buscador-lista')).toBeVisible();
  });
});
