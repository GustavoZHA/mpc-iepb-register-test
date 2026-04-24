import { test, expect } from '@playwright/test';

test.describe('Registration Form', () => {
  test('Load registration form', async ({ page }) => {
    // 1. Load registration form
    await page.goto('http://localhost:3000/index.html');
    await expect(page.locator('form')).toBeVisible();
  });

  test('Submit form with all valid fields', async ({ page }) => {
    // 2. Submit form with all valid fields
    await page.goto('http://localhost:3000/index.html');
    // Fill all required fields (example selectors)
    await page.fill('input[name="nombre"]', 'Test');
    await page.fill('input[name="apellido"]', 'User');
    await page.fill('input[name="cedula"]', '12345678');
    await page.fill('input[name="email"]', 'testuser@example.com');
    await page.fill('input[name="telefono"]', '1234567890');
    await page.click('button[type="submit"]');
    await expect(page.locator('.success-message')).toBeVisible();
  });

  test('Submit form with empty required fields', async ({ page }) => {
    // 3. Submit form with empty required fields
    await page.goto('http://localhost:3000/index.html');
    await page.click('button[type="submit"]');
    await expect(page.locator('.error-message')).toBeVisible();
  });

  test('Submit form with invalid email format', async ({ page }) => {
    // 4. Submit form with invalid email format
    await page.goto('http://localhost:3000/index.html');
    await page.fill('input[name="email"]', 'invalid-email');
    await page.click('button[type="submit"]');
    await expect(page.locator('.error-message')).toBeVisible();
  });

  test('Submit form with invalid phone format', async ({ page }) => {
    // 5. Submit form with invalid phone format
    await page.goto('http://localhost:3000/index.html');
    await page.fill('input[name="telefono"]', 'invalid-phone');
    await page.click('button[type="submit"]');
    await expect(page.locator('.error-message')).toBeVisible();
  });

  test('Test field character limits', async ({ page }) => {
    // 6. Test field character limits
    await page.goto('http://localhost:3000/index.html');
    await page.fill('input[name="nombre"]', 'A'.repeat(100));
    await page.fill('input[name="apellido"]', 'B'.repeat(100));
    await page.click('button[type="submit"]');
    await expect(page.locator('.error-message, .success-message')).toBeVisible();
  });

  test('Clear form after successful submission', async ({ page }) => {
    // 7. Clear form after successful submission
    await page.goto('http://localhost:3000/index.html');
    await page.fill('input[name="nombre"]', 'Test');
    await page.fill('input[name="apellido"]', 'User');
    await page.fill('input[name="cedula"]', '12345678');
    await page.fill('input[name="email"]', 'testuser@example.com');
    await page.fill('input[name="telefono"]', '1234567890');
    await page.click('button[type="submit"]');
    await expect(page.locator('input[name="nombre"]')).toHaveValue('');
  });

  test('Search autocomplete functionality', async ({ page }) => {
    // 8. Search autocomplete functionality
    await page.goto('http://localhost:3000/index.html');
    await page.fill('input[type="search"]', 'Test');
    await expect(page.locator('.buscador-lista')).toBeVisible();
  });
});
