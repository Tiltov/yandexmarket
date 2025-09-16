import { expect, Locator, Page } from "@playwright/test";
import { MarketPage } from "../MarketPage/MarketPage";
import { Filter } from "./Filter";
import { Product } from "./Product";

export class SearchPage extends MarketPage {
  public filter: Filter;

  constructor(page: Page) {
    super(page);
    this.filter = new Filter(page);
  }

  async loadProducts(amount: number): Promise<Product[]> {
    await this.page.locator("[value=list]").click();
    const productLocator: Locator = this.page.locator(Product.loc());
    await expect(productLocator).not.toHaveCount(0);
    let products: Locator[];
    while ((products = await productLocator.all()).length < amount) {
      await expect(products[products.length - 1]).toBeAttached();
      if (await this.page.locator("[data-auto=pager-more]").isVisible()) {
        await products[products.length - 1].scrollIntoViewIfNeeded();
        await this.page.waitForResponse(
          (response) => response.url().includes("/api/resolve/"),
          { timeout: 10 * 1000 }
        );
        await expect(productLocator).not.toHaveCount(products.length);
      } else break;
    }
    return (await productLocator.all()).map((locator) => new Product(locator));
  }
}
