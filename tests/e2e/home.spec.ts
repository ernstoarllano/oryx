import { expect, test } from '@playwright/test';

test.describe('Home Page', () => {
  test('should load the home page successfully', async ({ page }) => {
    await page.goto('/');

    await page.waitForLoadState('networkidle');

    await expect(page).toHaveTitle(/Oryx/);

    await expect(page.getByRole('button', { name: /Toggle Sidebar/i })).toBeVisible();

    await expect(page.locator('[data-sidebar="sidebar"]')).toBeVisible();

    await expect(page.getByAltText('MC')).toBeVisible();

    await expect(page.getByRole('link', { name: /Dashboard/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /Users/i })).toBeVisible();
  });

  test('should navigate to users page', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('link', { name: /Users/i }).click();

    await expect(page).toHaveURL('/users');

    await page.waitForLoadState('networkidle');
  });
});
