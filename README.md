# AutomationExercise Playwright TypeScript Automation

Automated end-to-end test suite for [AutomationExercise](https://automationexercise.com) built with **Playwright** and **TypeScript**.

## Prerequisites
- **Node.js** (v20+ recommended; tested on v24.15.0)
- **npm** (v10+ recommended; tested on v11.12.1)
- **Git**

## Setup Instructions
1. Clone the repository:
   ```bash
   git clone https://github.com/Akashgzp/AutomationExercise-Playwright-Automation.git
   cd AutomationExercise-Playwright-Automation
   ```

2. Install dependencies:
   ```bash
   npm install
   ```
3. Install Playwright browsers:
   ```bash
   npx playwright install
   ```

## Running Tests
- Run all tests (headless):
  ```bash
  npm test
  ```
- Run tests on Chromium only:
  ```bash
  npm run test:chromium
  ```
- Run tests in headed mode:
  ```bash
  npm run test:headed
  ```
- Open Playwright HTML report:
  ```bash
  npm run report
  ```

## Project Architecture & Folder Responsibilities
- `config/` — Centralizes environment values (e.g., `baseUrl`) so URLs are not scattered in tests.
- `fixtures/` — Extends Playwright's built-in `test` with typed Page Object fixtures (`test-fixtures.ts`) for clean dependency injection.
- `pages/` — Contains `BasePage.ts` (shared page navigation/state helpers) and specific Page Object classes (`HomePage.ts`) with locators and UI actions.
- `tests/` — Contains test specs (`homepage.smoke.spec.ts`) focusing on test flow, fixture usage, and assertions.
- `playwright.config.ts` — Configures test runner settings, reporters, timeouts, and browser projects.



