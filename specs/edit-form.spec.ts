import { test, expect } from '@playwright/test';

test.describe('Edit Form', () => {
  test('Load edit form', async ({ page }) => {
    // 1. Load edit form
    await page.goto('http://localhost:3000/editar.html');
    await expect(page.locator('form')).toBeVisible();
  });

  test('Search for member to edit', async ({ page }) => {
    // 2. Search for member to edit
    await page.goto('http://localhost:3000/editar.html');
    await page.fill('input[type="search"]', 'Test');
    await expect(page.locator('.buscador-lista')).toBeVisible();
  });

  test('Modify member information', async ({ page }) => {
    // 3. Modify member information
    await page.goto('http://localhost:3000/editar.html');
    await page.fill('input[name="nombre"]', 'Updated');
    await expect(page.locator('input[name="nombre"]')).toHaveValue('Updated');
  });

  test('Save edited member', async ({ page }) => {
    // 4. Save edited member
    await page.goto('http://localhost:3000/editar.html');
    await page.fill('input[name="nombre"]', 'Updated');
    await page.click('button[type="submit"]');
    await expect(page.locator('.success-message')).toBeVisible();
  });

  test('Cancel edit operation', async ({ page }) => {
    // 5. Cancel edit operation
    await page.goto('http://localhost:3000/editar.html');
    await page.click('button[type="reset"]');
    await expect(page.locator('input[name="nombre"]')).toHaveValue('');
  });

  test('Edit non-existent member', async ({ page }) => {
    // 6. Edit non-existent member
    await page.goto('http://localhost:3000/editar.html');
    await page.fill('input[type="search"]', 'NonExistent');
    await expect(page.locator('.error-message')).toBeVisible();
  });
});
