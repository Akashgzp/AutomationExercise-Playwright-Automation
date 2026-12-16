import { test, expect } from '../fixtures/test-fixtures';
import {
  AUTH_MESSAGES,
  LOGIN_NEGATIVE_CASES,
  SIGNUP_NEGATIVE_CASES,
  createUniqueRegistrationProfile,
  createUniqueSignupLead,
} from '../test-data/auth.data';

test.describe('Signup & Login Suite', { tag: '@auth' }, () => {
  test('TC_AUTH_01: should navigate to Signup / Login page from Home page', async ({
    page,
    homePage,
    authPage,
  }) => {
    await homePage.open();
    await homePage.goToSignupLogin();

    await expect(page).toHaveURL(/\/login/);
    await expect(page).toHaveTitle(/Automation Exercise - Signup \/ Login/);
    await expect(authPage.loginHeading).toBeVisible();
    await expect(authPage.signupHeading).toBeVisible();
    await expect(authPage.loggedInUserBanner).toBeHidden();
  });

  for (const data of LOGIN_NEGATIVE_CASES) {
    test(
      `${data.id}: should reject login with ${data.description}`,
      { tag: '@negative' },
      async ({ page, authPage }) => {
        await authPage.open();
        await authPage.submitLogin(data.email, data.password);

        if (data.expectedErrorType === 'missing-email') {
          const isValid = await authPage.isInputValid(authPage.loginEmailInput, 'Login Email');
          const message = await authPage.getInputValidationMessage(
            authPage.loginEmailInput,
            'Login Email'
          );
          expect(isValid, 'Expected HTML5 validity to be false for missing login email').toBe(
            false
          );
          expect(message).not.toBe('');
          await expect(authPage.loginErrorMessage).toBeHidden();
        } else if (data.expectedErrorType === 'missing-password') {
          const isValid = await authPage.isInputValid(
            authPage.loginPasswordInput,
            'Login Password'
          );
          const message = await authPage.getInputValidationMessage(
            authPage.loginPasswordInput,
            'Login Password'
          );
          expect(isValid, 'Expected HTML5 validity to be false for missing login password').toBe(
            false
          );
          expect(message).not.toBe('');
          await expect(authPage.loginErrorMessage).toBeHidden();
        } else {
          await expect(authPage.loginErrorMessage).toHaveCount(1);
          await expect(authPage.loginErrorMessage).toBeVisible();
          await expect(authPage.loginErrorMessage).toHaveText(data.expectedMessage!);
        }

        // Verify application remains on /login and never enters an authenticated state
        await expect.soft(page).toHaveURL(/\/login/);
        await expect.soft(page).toHaveTitle(/Signup \/ Login/);
        await expect.soft(authPage.loggedInUserBanner).toHaveCount(0);
        await expect.soft(authPage.logoutLink).toBeHidden();
        await expect.soft(authPage.deleteAccountLink).toBeHidden();
      }
    );
  }

  for (const data of SIGNUP_NEGATIVE_CASES) {
    test(
      `${data.id}: should reject signup with ${data.description}`,
      { tag: '@negative' },
      async ({ page, authPage }) => {
        await authPage.open();
        await authPage.submitSignup(data.name, data.email);

        const isMissingName = data.expectedErrorType === 'missing-name';
        const targetInput = isMissingName ? authPage.signupNameInput : authPage.signupEmailInput;
        const fieldLabel = isMissingName ? 'Signup Name' : 'Signup Email';

        const isValid = await authPage.isInputValid(targetInput, fieldLabel);
        const message = await authPage.getInputValidationMessage(targetInput, fieldLabel);

        expect(isValid, `Expected HTML5 validity to be false for ${fieldLabel}`).toBe(false);
        expect(message).not.toBe('');

        // Verify Step 2 registration form is not opened and user stays logged out
        await expect.soft(page).toHaveURL(/\/login/);
        await expect.soft(authPage.accountInfoHeading).toBeHidden();
        await expect.soft(authPage.signupErrorMessage).toBeHidden();
        await expect.soft(authPage.loggedInUserBanner).toBeHidden();
      }
    );
  }

  test('TC_AUTH_10: should proceed to Step 2 account form with valid unique signup lead', async ({
    page,
    authPage,
  }) => {
    const lead = createUniqueSignupLead();

    await authPage.open();
    await authPage.submitSignup(lead.name, lead.email);

    await expect(page).toHaveURL(/\/signup/);
    await expect(authPage.accountInfoHeading).toBeVisible();
    await expect(authPage.accountNameInput).toHaveValue(lead.name);
    await expect(authPage.accountEmailInput).toHaveValue(lead.email);
    await expect(authPage.accountEmailInput).toBeDisabled();
  });

  test(
    'TC_AUTH_11: should reject signup with an already registered email and clean up test account',
    { tag: '@negative' },
    async ({ page, authPage }) => {
      const profile = createUniqueRegistrationProfile();
      let registrationSubmitted = false;

      try {
        // 1. Provision a controlled unique account via UI
        await authPage.open();
        await authPage.submitSignup(profile.name, profile.email);
        await expect(authPage.accountInfoHeading).toBeVisible();

        registrationSubmitted = true;
        await authPage.completeAccountCreation(profile);

        await expect(authPage.accountCreatedHeading).toBeVisible();
        await expect(authPage.accountCreatedHeading).toContainText(AUTH_MESSAGES.accountCreated);

        await authPage.continueButton.click();
        await expect(authPage.loggedInUserBanner).toContainText(`Logged in as ${profile.name}`);

        // 2. Log out and attempt duplicate signup with the same registered email
        await authPage.logout();
        await expect(page).toHaveURL(/\/login/);

        await authPage.submitSignup('Duplicate Attempt', profile.email);

        await expect(authPage.signupErrorMessage).toHaveCount(1);
        await expect(authPage.signupErrorMessage).toBeVisible();
        await expect(authPage.signupErrorMessage).toHaveText(AUTH_MESSAGES.existingEmail);

        await expect.soft(page).toHaveURL(/\/(login|signup)/);
        await expect.soft(authPage.accountInfoHeading).toBeHidden();
        await expect.soft(authPage.loggedInUserBanner).toBeHidden();

      } finally {
        // 3. Always attempt cleanup if registration was submitted, without masking test errors
        if (registrationSubmitted) {
          try {
            if (!(await authPage.deleteAccountLink.isVisible())) {
              await authPage.open();
              await authPage.submitLogin(profile.email, profile.password);
            }
            if (await authPage.deleteAccountLink.isVisible()) {
              await authPage.deleteAccount();
              await expect(authPage.accountDeletedHeading).toContainText(
                AUTH_MESSAGES.accountDeleted
              );
            }
          } catch (cleanupError) {
            console.warn(
              `Cleanup warning: could not delete test account ${profile.email}:`,
              cleanupError
            );
          }
        }
      }
    }
  );
});
