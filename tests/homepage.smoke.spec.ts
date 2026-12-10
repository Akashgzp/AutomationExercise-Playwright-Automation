import { test } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('Homepage Smoke Test', () => {
  test('should open AutomationExercise homepage and verify title and main navigation', async ({ page }) => {
    const homePage = new HomePage(page);

    await homePage.goto();
    await homePage.verifyPageTitle();
    await homePage.verifyMainNavigationVisible();
  });
});
