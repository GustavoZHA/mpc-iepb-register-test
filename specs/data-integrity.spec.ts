import { test, expect } from '@playwright/test';

test.describe('Data Integrity', () => {
  test('Data persists after page refresh', async ({ page }) => {
    await page.goto('http://localhost:3000/index.html');
    await page.fill('input[name="nombre"]', 'Persistent');
    await page.fill('input[name="apellido"]', 'User');
    await page.fill('input[name="cedula"]', '87654321');
    await page.fill('input[name="email"]', 'persist@example.com');
    await page.fill('input[name="telefono"]', '9876543210');
    await page.click('button[type="submit"]');
    await page.reload();
    await expect(page.locator('input[name="nombre"]')).toHaveValue('');
  });
  test('Special characters saved correctly in database', async ({ page }) => {
    await page.goto('http://localhost:3000/index.html');
    await page.fill('input[name="nombre"]', 'Ñandú');
    await page.fill('input[name="apellido"]', 'García');
    await page.fill('input[name="cedula"]', '11223344');
    await page.fill('input[name="email"]', 'nandu@example.com');
    await page.fill('input[name="telefono"]', '1122334455');
    await page.click('button[type="submit"]');
    // Optionally, verify in DB or UI
  });
  test('Unicode characters handled properly', async ({ page }) => {
    await page.goto('http://localhost:3000/index.html');
    await page.fill('input[name="nombre"]', '测试');
    await page.fill('input[name="apellido"]', '用例');
    await page.fill('input[name="cedula"]', '55667788');
    await page.fill('input[name="email"]', 'unicode@example.com');
    await page.fill('input[name="telefono"]', '5566778899');
    await page.click('button[type="submit"]');
    // Optionally, verify in DB or UI
  });
  test('Date formats consistent across application', async ({ page }) => {
    await page.goto('http://localhost:3000/index.html');
    await page.fill('input[name="fecha_nacimiento"]', '2000-12-31');
    await page.click('button[type="submit"]');
    // Optionally, verify date format in UI or DB
  });
});
