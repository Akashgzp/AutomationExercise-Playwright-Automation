# AutomationExercise Playwright TypeScript Suite

End-to-end test framework built with **Playwright** and **TypeScript** for [AutomationExercise](https://automationexercise.com).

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
- `config/environment.ts` centralizes the application URL using `BASE_URL` with a fallback default (`https://automationexercise.com`).
- To target a different environment locally:
  ```powershell
  \$env:BASE_URL="https://automationexercise.com"; npm test
  ```


## Running Tests & Tag Selection
- **Run full test suite:** `npm test`
- **Run smoke-tagged tests only (`@smoke`):** `npm run test:smoke` (or `npx playwright test --grep @smoke`)
- **Run on Chromium only:** `npm run test:chromium`
- **Run in headed mode:** `npm run test:headed`

## Debugging & Reporting
- **Interactive UI Mode (time-travel debugging):** `npm run test:ui`
- **Playwright Inspector (step-by-step debug):** `npx playwright test --debug`
- **View HTML Report:** `npm run report`
- **Failure Artifacts:** Traces (`on-first-retry`), screenshots (`only-on-failure`), and videos (`retain-on-failure`) are stored in `test-results/` (ignored by Git).

## Project Structure
- `config/environment.ts` — Typed environment settings (`baseUrl`).
- `fixtures/test-fixtures.ts` — Typed Playwright fixtures injecting Page Objects.
- `pages/BasePage.ts` — Shared navigation, title, and URL helpers.
- `pages/HomePage.ts` — Homepage locators and actions.
- `tests/homepage.smoke.spec.ts` — `@smoke`-tagged test specs and assertions.
- `playwright.config.ts` — Runner timeouts, retries, reporters, and browser setup.
