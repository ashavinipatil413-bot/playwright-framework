# Playwright Framework (TypeScript)

An end-to-end test automation framework built with **Playwright + TypeScript**, using the **Page Object Model**, with a **GitHub Actions** CI pipeline. UI tests run against the [Swag Labs demo app](https://www.saucedemo.com), and API tests run against [DummyJSON](https://dummyjson.com).

## Features

- Page Object Model with custom fixtures
- UI tests and API tests in one framework
- Credentials kept out of the code: `.env` locally, GitHub Secrets in CI
- Test tagging (`@smoke`, `@api`) to run selected groups
- GitHub Actions pipeline: smoke on push/PR, full regression on schedule or manual run
- HTML report uploaded as a build artifact

## Tech stack

| Area | Tool |
|---|---|
| Test runner | Playwright Test |
| Language | TypeScript |
| Config / secrets | dotenv |
| CI | GitHub Actions |

## Project structure

```
playwright-framework/
├── .github/workflows/   # CI pipeline (playwright.yml)
├── Fixtures/            # Custom fixtures (baseTest, page object fixtures)
├── Pages/               # Page Objects (e.g. LoginPage)
├── tests/               # Test specs (UI tests, and tests/api for API tests)
├── test-data/           # Test data (JSON)
├── utils/               # Helpers (env.ts reads and validates env variables)
├── playwright.config.ts # Playwright configuration
├── .env.example         # Template for required environment variables
└── package.json
```

## Prerequisites

- Node.js 20 or later
- npm
- Git

## Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/ashavinipatil413-bot/playwright-framework.git
   cd playwright-framework
   ```
2. Install dependencies:
   ```bash
   npm ci
   ```
3. Install Playwright browsers:
   ```bash
   npx playwright install
   ```
4. Create your local environment file by copying the template:
   ```bash
   copy .env.example .env      # Windows (cmd)
   cp .env.example .env        # macOS / Linux
   ```
5. Fill in the values in `.env`:
   ```
   BASE_URL=https://www.saucedemo.com
   APP_USERNAME=standard_user
   APP_PASSWORD=secret_sauce

   API_BASE_URL=https://dummyjson.com
   API_USERNAME=emilys
   API_PASSWORD=emilyspass
   ```

> `.env` is listed in `.gitignore` and must never be committed. Only `.env.example` (with empty values) is committed.

## Running tests

| Goal | Command |
|---|---|
| Run all tests | `npx playwright test` |
| Run smoke tests only | `npx playwright test --grep @smoke` |
| Run API tests only | `npx playwright test --grep @api` |
| Run one file | `npx playwright test tests/login.spec.ts` |
| Run with a visible browser | `npx playwright test --headed` |
| Debug step by step | `npx playwright test --debug` |
| Open the HTML report | `npx playwright show-report` |

## Environment variables

| Variable | Purpose |
|---|---|
| `BASE_URL` | Base URL of the UI application |
| `APP_USERNAME` | UI login username |
| `APP_PASSWORD` | UI login password |
| `API_BASE_URL` | Base URL of the API under test |
| `API_USERNAME` | API login username |
| `API_PASSWORD` | API login password |

`utils/env.ts` checks these when tests start and fails with a clear `Missing environment variable` message if any are absent.

## Test tags

| Tag | Meaning |
|---|---|
| `@smoke` | Quick checks of critical flows (login) |
| `@api` | API tests (login endpoint, token use, negative cases) |

## CI/CD

The workflow in `.github/workflows/playwright.yml` runs on:

| Trigger | What runs |
|---|---|
| Push to `main` | Smoke tests |
| Pull request to `main` | Smoke tests |
| Schedule (weekdays, 03:30 UTC) | Full regression |
| Manual (`workflow_dispatch`) | Full regression |

**Secrets:** add `BASE_URL`, `APP_USERNAME`, `APP_PASSWORD`, `API_BASE_URL`, `API_USERNAME` and `API_PASSWORD` under *Settings → Secrets and variables → Actions → Repository secrets*.

**Report:** after each run, download the `playwright-report` artifact from the run's summary page and open `index.html`.

**Manual run:** go to *Actions → Playwright Tests → Run workflow*.

## Writing a new test

1. Add or reuse a Page Object in `Pages/`.
2. Register it as a fixture in `Fixtures/baseTest.ts` if it is new.
3. Create a spec in `tests/` and import from the fixtures:
   ```typescript
   import { test, expect } from '../Fixtures/baseTest';
   import { env } from '../utils/env';

   test('Login Test @smoke', async ({ loginPage, page }) => {
     await loginPage.open();
     await loginPage.login(env.username, env.password);
     await expect(page).toHaveURL(/inventory/);
   });
   ```
4. Tag it (`@smoke`, `@api`) so it runs in the right pipeline step.

## Roadmap

- [ ] More UI coverage (cart, checkout, logout, negative login)
- [ ] Data-driven tests from `test-data/`
- [ ] Screenshots and traces on failure, uploaded in CI
- [ ] Multiple environments (`.env.qa`, `.env.uat`)
- [ ] Reuse login with `storageState`
- [ ] Cross-browser projects (Chromium, Firefox, WebKit)

## Author

Ashavini Patil, QA Automation Engineer
