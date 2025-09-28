# Playwright Testing Project

This project is set up for end-to-end testing using Playwright with TypeScript.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Install Playwright browsers:
```bash
npx playwright install
```

## Running Tests

- Run all tests:
```bash
npx playwright test
```

- Run tests in UI mode:
```bash
npx playwright test --ui
```

- Run tests in a specific browser:
```bash
npx playwright test --project=chromium
```

- View test report:
```bash
npx playwright show-report
```

## Project Structure

- `/tests` - Contains all test files
- `playwright.config.ts` - Playwright configuration
- `/test-results` - Contains test results (generated when tests run)
- `/playwright-report` - Contains HTML test reports