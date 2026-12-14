import { test, expect } from '../fixtures/test-fixtures';

test.describe('Homepage Smoke Suite', () => {
  test(
    'should open AutomationExercise homepage and verify title and main navigation',
    { tag: '@smoke' },
    async ({ page, homePage }) => {
      await homePage.open();

      await expect(page).toHaveTitle(/Automation Exercise/);
      await expect(homePage.homeLink).toBeVisible();
      await expect(homePage.signupLoginLink).toBeVisible();
    }
  );
});
