import { expect, Locator, Page } from "@playwright/test";

export class MarketHeader {
  private page: Page;
  private headerLocator: Locator;
  private searchLocator: Locator;
  private searchButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.headerLocator = page.locator(
      "[data-apiary-widget-id='/content/header']"
    );
    this.searchLocator = this.headerLocator.locator("#header-search");
    this.searchButton = this.headerLocator.locator("[data-auto=search-button]");
  }

  async search(prompt: string) {
    await this.searchLocator.fill(prompt);
    await this.searchButton.click();
    await expect(this.page).toHaveURL(/.*search\?text=.*/);
  }
}
