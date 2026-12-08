# AutomationExercise Playwright TypeScript Automation

Automated end-to-end test suite for [AutomationExercise](https://automationexercise.com) built with **Playwright** and **TypeScript**.

## Prerequisites
- **Node.js** (v20+ recommended; tested on v24.15.0)
- **npm** (v10+ recommended; tested on v11.12.1)
- **Git**

## Setup Instructions
1. Clone the repository:
   ```bash
   git clone https://github.com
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
