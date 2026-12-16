import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { RegistrationProfile } from '../test-data/auth.data';

export class AuthPage extends BasePage {
  // Header & Session State Locators
  readonly signupLoginLink: Locator;
  readonly logoutLink: Locator;
  readonly deleteAccountLink: Locator;
  readonly loggedInUserBanner: Locator;

  // Headings
  readonly loginHeading: Locator;
  readonly signupHeading: Locator;

  // Login Locators
  readonly loginEmailInput: Locator;
  readonly loginPasswordInput: Locator;
  readonly loginButton: Locator;
  readonly loginErrorMessage: Locator;

  // Signup Step 1 Locators
  readonly signupNameInput: Locator;
  readonly signupEmailInput: Locator;
  readonly signupButton: Locator;
  readonly signupErrorMessage: Locator;

  // Signup Step 2 & Account Lifecycle Locators
  readonly accountInfoHeading: Locator;
  readonly accountNameInput: Locator;
  readonly accountEmailInput: Locator;
  readonly passwordInput: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly address1Input: Locator;
  readonly countrySelect: Locator;
  readonly stateInput: Locator;
  readonly cityInput: Locator;
  readonly zipcodeInput: Locator;
  readonly mobileNumberInput: Locator;
  readonly createAccountButton: Locator;
  readonly accountCreatedHeading: Locator;
  readonly accountDeletedHeading: Locator;
  readonly continueButton: Locator;

  constructor(page: Page) {
    super(page);

    this.signupLoginLink = page.locator('a[href="/login"]');
    this.logoutLink = page.locator('a[href="/logout"]');
    this.deleteAccountLink = page.locator('a[href="/delete_account"]');
    this.loggedInUserBanner = page.locator('li:has-text("Logged in as")');

    this.loginHeading = page.getByRole('heading', { name: 'Login to your account' });
    this.signupHeading = page.getByRole('heading', { name: 'New User Signup!' });

    this.loginEmailInput = page.locator('[data-qa="login-email"]');
    this.loginPasswordInput = page.locator('[data-qa="login-password"]');
    this.loginButton = page.locator('[data-qa="login-button"]');
    this.loginErrorMessage = page.locator('form[action="/login"] p');

    this.signupNameInput = page.locator('[data-qa="signup-name"]');
    this.signupEmailInput = page.locator('[data-qa="signup-email"]');
    this.signupButton = page.locator('[data-qa="signup-button"]');
    this.signupErrorMessage = page.locator('form[action="/signup"] p');

    this.accountInfoHeading = page.getByText('Enter Account Information');
    this.accountNameInput = page.locator('[data-qa="name"]');
    this.accountEmailInput = page.locator('[data-qa="email"]');
    this.passwordInput = page.locator('[data-qa="password"]');
    this.firstNameInput = page.locator('[data-qa="first_name"]');
    this.lastNameInput = page.locator('[data-qa="last_name"]');
    this.address1Input = page.locator('[data-qa="address"]');
    this.countrySelect = page.locator('[data-qa="country"]');
    this.stateInput = page.locator('[data-qa="state"]');
    this.cityInput = page.locator('[data-qa="city"]');
    this.zipcodeInput = page.locator('[data-qa="zipcode"]');
    this.mobileNumberInput = page.locator('[data-qa="mobile_number"]');
    this.createAccountButton = page.locator('[data-qa="create-account"]');
    this.accountCreatedHeading = page.locator('[data-qa="account-created"]');
    this.accountDeletedHeading = page.locator('[data-qa="account-deleted"]');
    this.continueButton = page.locator('[data-qa="continue-button"]');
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

  async completeAccountCreation(profile: RegistrationProfile): Promise<void> {
    await this.passwordInput.fill(profile.password);
    await this.firstNameInput.fill(profile.firstName);
    await this.lastNameInput.fill(profile.lastName);
    await this.address1Input.fill(profile.address);
    await this.countrySelect.selectOption(profile.country);
    await this.stateInput.fill(profile.state);
    await this.cityInput.fill(profile.city);
    await this.zipcodeInput.fill(profile.zipcode);
    await this.mobileNumberInput.fill(profile.mobileNumber);
    await this.createAccountButton.click();
  }

  async logout(): Promise<void> {
    await this.logoutLink.click();
  }

  async deleteAccount(): Promise<void> {
    await this.deleteAccountLink.click();
  }

  async getInputValidationMessage(locator: Locator, fieldLabel: string): Promise<string> {
    try {
      return await locator.evaluate((element: HTMLInputElement) => element.validationMessage);
    } catch (error) {
      throw new Error(`Failed to read HTML5 validationMessage for "${fieldLabel}"`, {
        cause: error,
      });
    }
  }

  async isInputValid(locator: Locator, fieldLabel: string): Promise<boolean> {
    try {
      return await locator.evaluate((element: HTMLInputElement) => element.checkValidity());
    } catch (error) {
      throw new Error(`Failed to evaluate HTML5 checkValidity() for "${fieldLabel}"`, {
        cause: error,
      });
    }
  }
}
