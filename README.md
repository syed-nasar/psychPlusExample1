## Wikipedia Playwright Automation

This repository implements a small, maintainable Playwright test suite against Wikipedia as a take-home assignment.

### What is covered

- **Search workflow**: From the Wikipedia landing page, switch to English, search for "Playwright", and validate:
  - The article page loads.
  - The table of contents is present.
  - The first paragraph contains expected keywords.
- **Navigation workflow**: From the Playwright article:
  - Click a link in the left sidebar (Random article).
  - Validate that the new page loads and its title is not empty.
- **Table validation workflow**: On `List of countries and dependencies by population`:
  - Validate that the main table exists.
  - Validate that the number of rows is greater than zero.
  - Validate that sorting changes the order of rows.

### Tech stack and structure

- **Framework**: Playwright Test (`@playwright/test`)
- **Language**: TypeScript
- **Pattern**: Page Object Model + small utilities

Structure:

- `src/pages`: Page Objects for key Wikipedia pages.
- `tests`: Playwright spec files.
- `playwright.config.ts`: Shared configuration and parallel execution settings.

### Setup

1. **Install dependencies**

```bash
npm install
```

2. **Install Playwright browsers**

```bash
npx playwright install --with-deps
```

### Running the tests

- **Headless (default, parallel):**

```bash
npm test
```

- **Headed mode for debugging:**

```bash
npm run test:headed
```

- **View HTML report:**

```bash
npm run test:report
```

### Design decisions (summary)

- **Page Object Model**: `WikipediaHomePage`, `ArticlePage`, and `CountriesByPopulationPage` encapsulate page-specific selectors and flows, keeping tests readable and focused on behavior.
- **Stable selectors**: Prefer role-based and semantic selectors (`getByRole`, ids) to reduce flakiness when Wikipedia markup changes.
- **Proper waits**: Rely on Playwright's auto-waiting combined with explicit `expect(...).toBeVisible()` and `toHaveURL()` assertions at key transitions.
- **Parallel execution**: Enabled via `fullyParallel: true` and multiple browser projects in `playwright.config.ts`.
- **Reporting**: Built-in HTML report is enabled via the `html` reporter; screenshots, traces, and videos are captured on failure to aid debugging.

