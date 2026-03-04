import { Page, Locator, expect } from '@playwright/test';

export class CountriesByPopulationPage {
  readonly page: Page;
  readonly mainTable: Locator;
  readonly sortableHeaders: Locator;

  constructor(page: Page) {
    this.page = page;
    this.mainTable = page.locator('table.wikitable.sortable').first();
    this.sortableHeaders = this.mainTable.locator('thead th[role="columnheader"], thead th');
  }

  async goto() {
    await this.page.goto('https://en.wikipedia.org/wiki/List_of_countries_and_dependencies_by_population');
    await expect(this.mainTable).toBeVisible();
  }

  async expectTableHasRowsGreaterThanZero() {
    const rowCount = await this.mainTable.locator('tbody tr').count();
    expect(rowCount).toBeGreaterThan(0);
  }

  async expectSortingChangesRowOrder(columnIndex = 1) {
    const cellSelector = `tbody tr td:nth-child(${columnIndex})`;
    const getColumnValues = async () => {
      const cells = this.mainTable.locator(cellSelector);
      const count = await cells.count();
      const values: string[] = [];
      for (let i = 0; i < Math.min(count, 10); i++) {
        values.push(((await cells.nth(i).textContent()) ?? '').trim());
      }
      return values;
    };

    const initialValues = await getColumnValues();

    const header = this.sortableHeaders.nth(columnIndex - 1);
    await expect(header).toBeVisible();
    await header.click();
    await this.page.waitForTimeout(500);

    const afterSortValues = await getColumnValues();

    expect(afterSortValues).not.toEqual(initialValues);
  }
}

