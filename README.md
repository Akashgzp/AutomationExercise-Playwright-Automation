# AutomationExercise Playwright TypeScript Suite

End-to-end test framework built with **Playwright** and **TypeScript** for AutomationExercise.

## Prerequisites
- **Node.js** (v20+)
- **npm** (v10+)
- **Git**

## Setup Instructions
1. Clone the repository:
   ```bash
   git clone https://github.com/Akashgzp/AutomationExercise-Playwright-Automation.git
   cd AutomationExercise-Playwright-Automation
   ```
2. Install dependencies and browsers:
   ```bash
   npm install
   npx playwright install
   ```

## Environment Configuration
- `config/environment.ts` centralizes the application URL using `BASE_URL` with a fallback default (`https://www.automationexercise.com`).
- To target a different environment locally:
  ```powershell
  $env:BASE_URL="https://www.automationexercise.com"; npm test
  ```

## Test Design & Data-Driven Approach
- **Scenario Matrix:** Signup and Login flows are structured around positive navigation, negative validation (missing fields, invalid credentials, malformed emails), and safe Step 1 unique lead initiation.
- **Typed Datasets (`test-data/auth.data.ts`):** Test inputs and expected error states are isolated from spec files using TypeScript interfaces (`LoginValidationCase`, `SignupValidationCase`) and native JavaScript uniqueness (`createUniqueSignupLead()`), avoiding hardcoded personal credentials or third-party data generators.
- **Parameterization (`tests/auth.spec.ts`):** Uses Playwright's native `for...of` loop pattern to generate independent, descriptive test cases per dataset while keeping all assertions strictly in the test layer.

## Assertions, Error Handling & Failure Diagnostics
- **Web-First & Negative Assertions (`tests/auth.spec.ts`):** Verifies both expected validation feedback (HTML5 `checkValidity()` / `validationMessage` vs. server-side error messages) and negative state checks (`toBeHidden()`, `toHaveCount(0)`, `toHaveURL()`, `toHaveTitle()`) using `expect.soft()` for multi-attribute failure checks.
- **Contextual Error Handling (`pages/AuthPage.ts`):** Page Object helper methods wrap DOM evaluations in `try/catch` blocks that preserve the original `cause` while keeping all `expect()` assertions strictly in the test layer.
- **Artifacts on Failure (`playwright.config.ts`):** Traces (`on-first-retry`), screenshots (`only-on-failure`), and videos (`retain-on-failure`) are automatically captured in `test-results/` and inspected via `npm run report`.


## Running Tests & Tag Selection
- **Run full test suite:** `npm test`
- **Run smoke-tagged tests only (`@smoke`):** `npm run test:smoke` (or `npx playwright test --grep @smoke`)
- **Run authentication suite (`@auth`):** `npm run test:auth` (or `npx playwright test --grep @auth`)
- **Run negative validation tests only (`@negative`):** `npm run test:negative` (or `npx playwright test --grep @negative`)
- **Run on Chromium only:** `npm run test:chromium`
- **Run in headed mode:** `npm run test:headed`

## Debugging & Reporting
- **Interactive UI Mode (time-travel debugging):** `npm run test:ui`
- **Playwright Inspector (step-by-step debug):** `npx playwright test --debug`
- **View HTML Report:** `npm run report`
- **Failure Artifacts:** Traces (`on-first-retry`), screenshots (`only-on-failure`), and videos (`retain-on-failure`) are stored in `test-results/` (ignored by Git).

## Project Structure
- `config/environment.ts` — Typed environment settings (`baseUrl`).
- `fixtures/test-fixtures.ts` — Typed Playwright fixtures injecting `HomePage` and `AuthPage`.
- `pages/BasePage.ts` — Shared navigation, title, and URL helpers.
- `pages/HomePage.ts` — Homepage locators and navigation actions.
- `pages/AuthPage.ts` — Signup and Login locators, form submission actions, and HTML5 validation helpers.
- `test-data/auth.data.ts` — Typed positive/negative datasets and dynamic unique signup lead generator.
- `tests/homepage.smoke.spec.ts` — `@smoke`-tagged homepage test specs.
- `tests/auth.spec.ts` — `@auth`-tagged data-driven Signup and Login test specs.
- `playwright.config.ts` — Runner timeouts, retries, reporters, and browser setup.


