import { test, expect } from '@playwright/test';

test.describe('Homepage Smoke Test', () => {
  test('should open AutomationExercise homepage and verify title and main navigation', async ({ page }) => {
    await page.goto('/');

    // Verify page title
    await expect(page).toHaveTitle(/Automation Exercise/);

    // Verify key user-facing navigation elements
    await expect(page.getByRole('link', { name: 'Home' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Signup / Login' })).toBeVisible();
  });
});
