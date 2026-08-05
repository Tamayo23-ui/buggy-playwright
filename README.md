# Buggy JustTestIt Playwright Automation

This repository contains automated end-to-end tests for the Buggy JustTestIt website using Playwright and TypeScript.

## What is included

- `tests/auth/register.spec.ts`: covers registration flows
- `tests/auth/login.spec.ts`: covers login flows
- `pages/RegisterPage.ts`: page object for registration actions
- `pages/LoginPage.ts`: page object for login actions
- `playwright.config.ts`: Playwright configuration for browser and timeout settings

## Prerequisites

1. Install Node.js (recommended v18 or later).
2. Ensure Git is available if cloning the repository.
3. Install Playwright dependencies.

## Install dependencies

Open a terminal in the project root and run:

```bash
npm install
```

## Run the tests

To execute the full test suite:

```bash
npm test
```

To run tests in headed mode (browser visible):

```bash
npm run test:headed
```

## Notes

- Tests use the `baseURL` configured in `playwright.config.ts`.
- The project currently keeps only the four authentication cases: valid registration, duplicate registration, successful login, and failed login with invalid credentials.
- If the site changes, selectors in `pages/RegisterPage.ts` and `pages/LoginPage.ts` may need to be updated.

## Troubleshooting

- If tests fail due to missing packages, re-run `npm install`.
- If Playwright browsers are not installed, install them with:

```bash
npx playwright install
```

- If a test is unstable, review the `tests/auth` files and the page objects in `pages/`.
