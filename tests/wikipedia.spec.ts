import { test } from '@playwright/test';
import { WikipediaHomePage } from '../src/pages/WikipediaHomePage';
import { ArticlePage } from '../src/pages/ArticlePage';
import { CountriesByPopulationPage } from '../src/pages/CountriesByPopulationPage';

test.describe('Wikipedia - Search and Navigation', () => {
  test('Search workflow: Playwright article', async ({ page }) => {
    const home = new WikipediaHomePage(page);
    await home.goto();
    await home.selectEnglish();
    await home.search('Playwright');

    const article = new ArticlePage(page);
    await article.expectLoaded();
    await article.expectTableOfContentsPresent();
    await article.expectFirstParagraphContainsKeywords(['playwright', 'automation', 'testing']);
  });

  test('Navigation workflow: left sidebar link', async ({ page }) => {
    const home = new WikipediaHomePage(page);
    await home.goto();
    await home.selectEnglish();
    await home.search('Playwright');

    const article = new ArticlePage(page);
    await article.expectLoaded();
    await article.clickLeftSidebarLink('Random article');
    await article.expectTitleNotEmpty();
  });
});

test.describe('Wikipedia - Table validation', () => {
  test('Countries by population table', async ({ page }) => {
    const countriesPage = new CountriesByPopulationPage(page);
    await countriesPage.goto();
    await countriesPage.expectTableHasRowsGreaterThanZero();
    await countriesPage.expectSortingChangesRowOrder(1);
  });
});

