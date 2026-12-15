import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  readonly homeLink: Locator;
  readonly signupLoginLink: Locator;

  constructor(page: Page) {
    super(page);
    this.homeLink = page.getByRole('link', { name: 'Home' });
    this.signupLoginLink = page.getByRole('link', { name: 'Signup / Login' });
  }

  async open(): Promise<void> {
    await this.navigateTo('/');
  }

  async goToSignupLogin(): Promise<void> {
    await this.signupLoginLink.click();
  }
}
