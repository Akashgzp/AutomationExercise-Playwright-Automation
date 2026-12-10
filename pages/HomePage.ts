import { Locator, Page, expect } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly homeLink: Locator;
  readonly signupLoginLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.homeLink = page.getByRole('link', { name: 'Home' });
    this.signupLoginLink = page.getByRole('link', { name: 'Signup / Login' });
  }

  async goto(): Promise<void> {
    await this.page.goto('/');
  }

  async verifyPageTitle(): Promise<void> {
    await expect(this.page).toHaveTitle(/Automation Exercise/);
  }

  async verifyMainNavigationVisible(): Promise<void> {
    await expect(this.homeLink).toBeVisible();
    await expect(this.signupLoginLink).toBeVisible();
  }
}
