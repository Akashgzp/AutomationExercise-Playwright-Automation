import { test, expect } from '../fixtures/test-fixtures';
import {
  LOGIN_NEGATIVE_CASES,
  SIGNUP_NEGATIVE_CASES,
  createUniqueSignupLead,
} from '../test-data/auth.data';

test.describe('Signup & Login Data-Driven Suite', { tag: '@auth' }, () => {
  test('TC_AUTH_01: should navigate to Signup / Login page from Home page', async ({
    page,
    homePage,
    authPage,
  }) => {
    await homePage.open();
    await homePage.goToSignupLogin();

    await expect(page).toHaveURL(/\/login/);
    await expect(authPage.loginHeading).toBeVisible();
    await expect(authPage.signupHeading).toBeVisible();
  });

  for (const data of LOGIN_NEGATIVE_CASES) {
    test(`${data.id}: should reject login with ${data.description}`, async ({ authPage }) => {
      await authPage.open();
      await authPage.submitLogin(data.email, data.password);

      if (data.expectedErrorType === 'missing-email') {
        const message = await authPage.getInputValidationMessage(authPage.loginEmailInput);
        expect(message).not.toBe('');
      } else if (data.expectedErrorType === 'missing-password') {
        const message = await authPage.getInputValidationMessage(authPage.loginPasswordInput);
        expect(message).not.toBe('');
      } else {
        await expect(authPage.loginErrorMessage).toBeVisible();
        await expect(authPage.loginErrorMessage).toHaveText(data.expectedMessage!);
      }
    });
  }

  for (const data of SIGNUP_NEGATIVE_CASES) {
    test(`${data.id}: should reject signup with ${data.description}`, async ({ authPage }) => {
      await authPage.open();
      await authPage.submitSignup(data.name, data.email);

      const targetInput =
        data.expectedErrorType === 'missing-name'
          ? authPage.signupNameInput
          : authPage.signupEmailInput;

      const message = await authPage.getInputValidationMessage(targetInput);
      expect(message).not.toBe('');
      await expect(authPage.accountInfoHeading).toBeHidden();
    });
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
  });
});
