## Wikipedia UI Automation - Test Plan

### 1. Scope and objectives

- **Objective**: Automate a small but representative subset of Wikipedia UI flows using Playwright, demonstrating maintainable design, reliable assertions, and parallel execution.
- **In scope**:
  - Search workflow from the landing page to an article.
  - In-article navigation via left sidebar.
  - Table validation on a data-heavy article.
- **Out of scope**:
  - Authentication, editing, or user preferences.
  - Mobile layouts and localization beyond English.

### 2. Test scenarios

#### 2.1 Search workflow

- **ID**: `SEARCH_001`
- **Preconditions**: Wikipedia is reachable (`https://www.wikipedia.org`).
- **Steps**:
  1. Navigate to `https://www.wikipedia.org`.
  2. Select English.
  3. Search for "Playwright".
  4. Wait for the article page to load.
- **Validations**:
  - URL matches `https://en.wikipedia.org/wiki/…`.
  - Main heading is visible.
  - Table of contents (`#toc`) is present.
  - First paragraph contains keywords: "playwright", "automation", "testing" (case-insensitive).

#### 2.2 Navigation workflow

- **ID**: `NAV_001`
- **Preconditions**: On the "Playwright" article page.
- **Steps**:
  1. From `SEARCH_001`, on the article page, click "Random article" in the left sidebar.
  2. Wait for navigation to complete.
- **Validations**:
  - URL changes from the Playwright article URL.
  - Page title is not empty.
  - Main heading is visible.

#### 2.3 Table validation workflow

- **ID**: `TABLE_001`
- **Target page**: `List of countries and dependencies by population`.
- **Steps**:
  1. Navigate directly to `https://en.wikipedia.org/wiki/List_of_countries_and_dependencies_by_population`.
  2. Locate the first sortable wikitable.
  3. Capture the first N (e.g., 10) values from a specific column.
  4. Click the corresponding sortable header to sort.
  5. Capture the first N values again.
- **Validations**:
  - Main table is visible.
  - Row count in `tbody` is greater than zero.
  - The column values before and after sorting differ, indicating a change in row order.

### 3. Test data

- **Search term**: `"Playwright"`.
- **Keywords**: `"playwright"`, `"automation"`, `"testing"` in the first paragraph (allows for minor wording changes while still validating relevance).
- **Column index**: Column 1 on the population table, using text comparison of the top 10 rows.

### 4. Environment and configuration

- **Environment**: Public Wikipedia site in production.
- **Browsers**:
  - Chromium (Desktop Chrome profile).
  - Firefox.
  - WebKit (Desktop Safari profile).
- **Configuration**:
  - `baseURL`: `https://www.wikipedia.org`.
  - Parallel execution: enabled (`fullyParallel: true`).
  - Retries in CI: 2 (to mitigate transient network issues).
  - Artifacts: traces, screenshots, and videos retained on failure.

### 5. Risks and mitigations

- **Content volatility**: Wikipedia content can change, causing brittle assertions.
  - *Mitigation*: Use high-level, keyword-based content checks and structural assertions (e.g., presence of headings, table of contents).
- **UI/selector changes**: Wikipedia markup may evolve.
  - *Mitigation*: Prefer semantic/role-based selectors and ids over brittle CSS or XPath.
- **Network flakiness**: Tests rely on external site availability.
  - *Mitigation*: Enable retries in CI, configure reasonable timeouts, and keep steps idempotent.

### 6. Execution and reporting

- **Execution**:
  - Local runs via `npm test` (headless) and `npm run test:headed` for debugging.
  - Tests run in parallel across browsers and specs by default.
- **Reporting**:
  - Console reporter (`list`) for quick feedback.
  - HTML report (`playwright-report`) for detailed run history, including screenshots and traces for failed tests.

