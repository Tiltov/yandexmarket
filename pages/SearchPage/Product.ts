import { Locator, Page } from "@playwright/test";

export class Product {
  private page: Page;
  private productLocator: Locator;

  constructor(locator: Locator) {
    this.page = locator.page();
    this.productLocator = locator;
  }

  static loc(): string {
    return "[data-auto-themename=listDetailed]";
  }

  async getTitle(): Promise<string> {
    return await this.productLocator
      .locator("[data-auto=snippet-title]")
      .innerText();
  }

  async getPrice(): Promise<number> {
    const [price] = await this.productLocator
      .locator("[data-auto=snippet-price-current]")
      .allInnerTexts();
    return Number(price.replace(/\s+|₽/gm, ""));
  }

  async getOption(option: string): Promise<string> {
    return await this.productLocator
      .locator("._1ENFO > div > div")
      .filter({ hasText: option })
      .locator("*:nth-child(2)")
      // .nth(1)
      .innerText({ timeout: 30 * 1000 });
  }
}
