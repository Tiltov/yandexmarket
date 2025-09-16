import { expect, Locator, Page } from "@playwright/test";

export class Filter {
  private page: Page;
  private filterLocator: Locator;

  private deliveryInterval: Locator;
  private vendors: Locator;

  constructor(page: Page) {
    this.page = page;
    this.filterLocator = page.locator("#searchFilters");
    this.deliveryInterval = this.filterLocator.locator(
      "[data-filter-id=delivery-interval]"
    );

    this.vendors = this.filterLocator.locator("[data-filter-id='7893318']");
  }

  async setDeliveryInterval(interval: string) {
    await expect(this.deliveryInterval).toBeVisible();
    await this.deliveryInterval.getByText(interval, { exact: true }).click();
    await this.page.waitForResponse(
      (response) => response.url().includes("/api/resolve/"),
      { timeout: 20 * 1000 }
    );
    await expect(
      this.page.locator("[data-auto=SerpStatic-loader]")
    ).not.toBeVisible();
  }

  async setVendors(vendors: string[]) {
    await expect(this.vendors).toBeVisible();
    const expandButton: Locator = this.vendors
      .locator("[data-baobab-name=showMoreFilters]")
      .locator("//button[@aria-expanded]");
    await expect(expandButton).toBeVisible();
    if ((await expandButton.getAttribute("aria-expanded")) !== "true") {
      await expandButton.click();
      await this.page.waitForResponse(
        (response) => response.url().includes("/api/resolve/"),
        { timeout: 20 * 1000 }
      );
      expect(
        this.vendors
          .locator("[data-baobab-name=showMoreFilters]")
          .locator("//button[@aria-expanded]")
      );
    }

    await Promise.all(
      vendors.map((v) =>
        expect(this.vendors.getByText(v, { exact: true })).toBeVisible()
      )
    );

    await Promise.all(
      vendors.map((v) =>
        this.vendors.getByText(v, { exact: true }).dispatchEvent("click")
      )
    );

    await expect(
      this.page.locator("[data-auto=SerpStatic-loader]")
    ).not.toBeVisible();
  }
}
