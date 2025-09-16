import { test } from "@playwright/test";
import { MainPage } from "../pages/MainPage/MainPage";
import { Product } from "../pages/SearchPage/Product";

test("search smartphones", async ({ page }) => {
  const mainPage = new MainPage(page);
  await mainPage.goto();
  const searchPage = await mainPage.searchProducts("телефоны");
  await searchPage.filter.setDeliveryInterval("Сегодня");
  await searchPage.filter.setVendors(["Apple", "Samsung", "Xiaomi", "HUAWEI"]);

  const products: Product[] = await searchPage.loadProducts(40);
  console.log(products.length);
  console.log(
    (
      await Promise.all(
        products.map(async (product) => {
          const [mAhStr, screen, title, price] = await Promise.all([
            product.getOption("Аккумулятор"),
            product.getOption("Экран"),
            product.getTitle(),
            product.getPrice(),
          ]);
          const mAh: number = Number(mAhStr.split(" ")[0]);
          if (
            mAh > 5000 &&
            price > 10000 &&
            (screen.includes("IPS") || screen.includes("AMOLED"))
          )
            return [title, price];
        })
      )
    ).filter((x) => x != undefined)
  );
});
