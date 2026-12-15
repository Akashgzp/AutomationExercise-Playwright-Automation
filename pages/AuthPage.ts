import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class AuthPage extends BasePage {
  readonly loginHeading: Locator;
  readonly signupHeading: Locator;

  // Login locators
  readonly loginEmailInput: Locator;
  readonly loginPasswordInput: Locator;
  readonly loginButton: Locator;
  readonly loginErrorMessage: Locator;

  // Signup Step 1 locators
  readonly signupNameInput: Locator;
  readonly signupEmailInput: Locator;
  readonly signupButton: Locator;

  // Signup Step 2 locators
  readonly accountInfoHeading: Locator;
  readonly accountNameInput: Locator;
  readonly accountEmailInput: Locator;

  constructor(page: Page) {
    super(page);
    this.loginHeading = page.getByRole('heading', { name: 'Login to your account' });
    this.signupHeading = page.getByRole('heading', { name: 'New User Signup!' });

    this.loginEmailInput = page.locator('[data-qa="login-email"]');
    this.loginPasswordInput = page.locator('[data-qa="login-password"]');
    this.loginButton = page.locator('[data-qa="login-button"]');
    this.loginErrorMessage = page.locator('form[action="/login"] p');

    this.signupNameInput = page.locator('[data-qa="signup-name"]');
    this.signupEmailInput = page.locator('[data-qa="signup-email"]');
    this.signupButton = page.locator('[data-qa="signup-button"]');

    this.accountInfoHeading = page.getByText('Enter Account Information');
    this.accountNameInput = page.locator('[data-qa="name"]');
    this.accountEmailInput = page.locator('[data-qa="email"]');
  }

  async open(): Promise<void> {
    await this.navigateTo('/login');
  }

  async submitLogin(email: string, password: string): Promise<void> {
    await this.loginEmailInput.fill(email);
    await this.loginPasswordInput.fill(password);
    await this.loginButton.click();
  }

  async submitSignup(name: string, email: string): Promise<void> {
    await this.signupNameInput.fill(name);
    await this.signupEmailInput.fill(email);
    await this.signupButton.click();
  }

  async getInputValidationMessage(locator: Locator): Promise<string> {
    return locator.evaluate((element: HTMLInputElement) => element.validationMessage);
  }
}
