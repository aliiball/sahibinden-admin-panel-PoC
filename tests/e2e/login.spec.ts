import { expect, test } from '@playwright/test';

test('login with mock credentials lands on dashboard', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('E-posta').fill('admin@aperant.test');
  await page.getByLabel('Şifre').fill('admin123');
  await page.getByRole('button', { name: /giriş yap/i }).click();
  await expect(page).toHaveURL(/\/admin\/dashboard/);
});
