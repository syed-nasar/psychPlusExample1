import { Page, Locator, expect } from '@playwright/test';

export class ArticlePage {
  readonly page: Page;
  readonly firstHeading: Locator;
  readonly tableOfContents: Locator;
  readonly firstParagraph: Locator;
  readonly leftSidebar: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstHeading = page.locator('#firstHeading');
    this.tableOfContents = page.locator('#toc');
    this.firstParagraph = page.locator('#mw-content-text .mw-parser-output > p').first();
    this.leftSidebar = page.locator('#mw-panel');
  }

  async expectLoaded() {
    await expect(this.firstHeading).toBeVisible();
    await expect(this.page).toHaveURL(/en\.wikipedia\.org\/wiki\//);
  }

  async expectTableOfContentsPresent() {
    await expect(this.tableOfContents).toBeVisible();
  }

  async expectFirstParagraphContainsKeywords(keywords: string[]) {
    const text = (await this.firstParagraph.textContent()) ?? '';
    for (const keyword of keywords) {
      expect.soft(text.toLowerCase()).toContain(keyword.toLowerCase());
    }
  }

  async clickLeftSidebarLink(linkName: string) {
    const link = this.leftSidebar.getByRole('link', { name: linkName });
    await expect(link).toBeVisible();
    await link.click();
  }

  async expectTitleNotEmpty() {
    const title = await this.page.title();
    expect(title.trim().length).toBeGreaterThan(0);
  }
}

