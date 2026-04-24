import { test, expect } from '@playwright/test';

test.describe('Form Validation', () => {
  test('Nombre: Empty submission → error', async ({ page }) => {
    await page.goto('http://localhost:3000/index.html');
    await page.fill('input[name="nombre"]', '');
    await page.click('button[type="submit"]');
    await expect(page.locator('.error-message')).toBeVisible();
  });
  test('Nombre: Special characters → validate handling', async ({ page }) => {
    await page.goto('http://localhost:3000/index.html');
    await page.fill('input[name="nombre"]', '@#$%');
    await page.click('button[type="submit"]');
    await expect(page.locator('.error-message, .success-message')).toBeVisible();
  });
  test('Apellido: Empty submission → error', async ({ page }) => {
    await page.goto('http://localhost:3000/index.html');
    await page.fill('input[name="apellido"]', '');
    await page.click('button[type="submit"]');
    await expect(page.locator('.error-message')).toBeVisible();
  });
  test('Cédula: Invalid format → validation error', async ({ page }) => {
    await page.goto('http://localhost:3000/index.html');
    await page.fill('input[name="cedula"]', 'invalid');
    await page.click('button[type="submit"]');
    await expect(page.locator('.error-message')).toBeVisible();
  });
  test('Cédula: Duplicate entry → appropriate message', async ({ page }) => {
    await page.goto('http://localhost:3000/index.html');
    await page.fill('input[name="cedula"]', '12345678');
    await page.click('button[type="submit"]');
    await expect(page.locator('.error-message')).toBeVisible();
  });
  test('Fecha de Nacimiento: Future date → error', async ({ page }) => {
    await page.goto('http://localhost:3000/index.html');
    await page.fill('input[name="fecha_nacimiento"]', '2999-01-01');
    await page.click('button[type="submit"]');
    await expect(page.locator('.error-message')).toBeVisible();
  });
  test('Teléfono: Non-numeric input → error', async ({ page }) => {
    await page.goto('http://localhost:3000/index.html');
    await page.fill('input[name="telefono"]', 'abcde');
    await page.click('button[type="submit"]');
    await expect(page.locator('.error-message')).toBeVisible();
  });
  test('Email: Invalid format → error', async ({ page }) => {
    await page.goto('http://localhost:3000/index.html');
    await page.fill('input[name="email"]', 'not-an-email');
    await page.click('button[type="submit"]');
    await expect(page.locator('.error-message')).toBeVisible();
  });
  test('Dirección: Very long input → truncation or error', async ({ page }) => {
    await page.goto('http://localhost:3000/index.html');
    await page.fill('input[name="direccion"]', 'A'.repeat(300));
    await page.click('button[type="submit"]');
    await expect(page.locator('.error-message, .success-message')).toBeVisible();
  });
});
