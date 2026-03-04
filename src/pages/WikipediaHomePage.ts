import { Page, Locator, expect } from '@playwright/test';

export class WikipediaHomePage {
  readonly page: Page;
  readonly englishLink: Locator;
  readonly searchInput: Locator;

  constructor(page: Page) {
    this.page = page;
    this.englishLink = page.locator('#js-link-box-en');
    this.searchInput = page.locator('input#searchInput');
  }

  async goto() {
    await this.page.goto('/');
  }

  async selectEnglish() {
    await this.englishLink.click();
    await expect(this.page).toHaveURL(/en\.wikipedia\.org/);
  }

  async search(term: string) {
    await this.searchInput.waitFor({ state: 'visible' });
    await this.searchInput.fill(term);
    await this.searchInput.press('Enter');
    await expect(this.page).toHaveURL(/en\.wikipedia\.org\/wiki\//);
  }
}

