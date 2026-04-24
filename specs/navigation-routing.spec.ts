import { test, expect } from '@playwright/test';

test.describe('Navigation & Routing', () => {
  test('Access home page', async ({ page }) => {
    // 1. Access home page
    await page.goto('http://localhost:3000/home.html');
    await expect(page.locator('button:has-text("Registrar Miembros")')).toBeVisible();
    await expect(page.locator('button:has-text("Editar Miembros")')).toBeVisible();
    await expect(page.locator('button:has-text("Ver Información")')).toBeVisible();
  });

  test('Click "Registrar Miembros"', async ({ page }) => {
    // 2. Click "Registrar Miembros"
    await page.goto('http://localhost:3000/home.html');
    await page.click('button:has-text("Registrar Miembros")');
    await expect(page).toHaveURL(/.*index\.html/);
  });

  test('Click "Editar Miembros"', async ({ page }) => {
    // 3. Click "Editar Miembros"
    await page.goto('http://localhost:3000/home.html');
    await page.click('button:has-text("Editar Miembros")');
    await expect(page).toHaveURL(/.*editar\.html/);
  });

  test('Click "Ver Información"', async ({ page }) => {
    // 4. Click "Ver Información"
    await page.goto('http://localhost:3000/home.html');
    await page.click('button:has-text("Ver Información")');
    await expect(page).toHaveURL(/.*ver\.html/);
  });

  test('Click home button on any page', async ({ page }) => {
    // 5. Click home button on any page to return to home
    await page.goto('http://localhost:3000/index.html');
    await page.click('button.btn-home');
    await expect(page).toHaveURL(/.*home\.html/);
  });
});
