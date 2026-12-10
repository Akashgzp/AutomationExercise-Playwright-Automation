import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('Homepage Smoke Test', () => {
  test('should open AutomationExercise homepage and verify title and main navigation', async ({ page }) => {
    const homePage = new HomePage(page);

    await homePage.goto();

    await expect(page).toHaveTitle(/Automation Exercise/);
    await expect(homePage.homeLink).toBeVisible();
    await expect(homePage.signupLoginLink).toBeVisible();
  });
});
