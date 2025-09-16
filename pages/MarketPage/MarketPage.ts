import { Page } from "@playwright/test";
import { MarketHeader } from "./MarketHeader";

export class MarketPage {
  protected page: Page;
  protected header: MarketHeader;

  constructor(page: Page) {
    this.page = page;
    this.header = new MarketHeader(page);
  }

  async goto() {
    await this.page.goto("https://market.yandex.ru/");
  }
}
