import { test, expect } from "@playwright/test";
const products = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  title: "Product " + (i + 1),
  price: 19.95,
  category: i < 6 ? "electronics" : "jewelery",
  image: "https://fakestoreapi.com/img/test.jpg",
  rating: { rate: 4.2, count: 10 },
}));
const endpoint = "https://fakestoreapi.com/products";
test("select and clear category without reloading", async ({ page }) => {
  let requests = 0;
  await page.route(endpoint, (route) => {
    requests++;
    return route.fulfill({ json: products });
  });
  await page.goto("/");
  const category = page.getByRole("combobox", { name: "Category" });
  await category.selectOption("electronics", { timeout: 4000 });
  await expect(page.getByRole("article")).toHaveCount(6);
  await expect(page.getByText("Product 7", { exact: true })).toHaveCount(0);
  await category.selectOption("");
  await expect(page.getByText("Product 7", { exact: true })).toBeVisible();
  expect(requests).toBe(1);
});
test("banner tracks the second full row on resize and filtering", async ({
  page,
}) => {
  await page.route(endpoint, (route) => route.fulfill({ json: products }));
  await page.goto("/");
  const beforeBanner = page.locator("article:has(~ aside)");
  await expect(beforeBanner).toHaveCount(8);
  for (const [width, count] of [
    [800, 6],
    [390, 4],
    [1280, 8],
  ]) {
    await page.setViewportSize({ width, height: 720 });
    await expect(beforeBanner).toHaveCount(count);
    const banner = page.getByRole("complementary");
    expect(
      await banner.evaluate(
        (el) => el.clientWidth === el.parentElement?.clientWidth,
      ),
    ).toBe(true);
  }
  await page.getByRole("combobox").selectOption("electronics");
  await expect(page.getByRole("complementary")).toHaveCount(0);
  await page.setViewportSize({ width: 390, height: 720 });
  await expect(beforeBanner).toHaveCount(4);
});
test("scroll reveals unique products and stops at the end", async ({
  page,
}) => {
  await page.route(endpoint, (route) =>
    route.fulfill({ json: [...products, products[0]] }),
  );
  await page.goto("/");
  const cards = page.getByRole("article");
  await expect(cards).toHaveCount(8);
  for (const count of [16, 20, 20]) {
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await expect(cards).toHaveCount(count);
  }
  await expect(cards.getByRole("heading")).toHaveText(
    products.map((p) => p.title),
  );
  await page.getByRole("combobox").selectOption("electronics");
  await expect(cards).toHaveCount(6);
  await page.getByRole("combobox").selectOption("");
  await expect(cards).toHaveCount(8);
});
test("loading, error, retry and empty catalog", async ({ page }) => {
  let release!: () => void;
  const pending = new Promise<void>((resolve) => {
    release = resolve;
  });
  let first = true;
  await page.route(endpoint, async (route) => {
    if (!first) return route.fulfill({ json: [] });
    first = false;
    await pending;
    return route.fulfill({ status: 503 });
  });
  await page.goto("/");
  await expect(page.getByLabel("Loading products")).toBeVisible();
  release();
  await expect(page.getByText("Unable to load products.")).toBeVisible();
  await page.getByRole("button", { name: "Retry" }).click();
  await expect(page.getByText("No products found.")).toBeVisible();
});
if (process.env.LIVE)
  test("live catalog", async ({ page }) => {
    await page.goto("/");
    const first = page.getByRole("article").first();
    await expect(first).toBeVisible({ timeout: 18000 });
    await expect
      .poll(() =>
        first
          .locator("img")
          .evaluate((el) =>
            el instanceof HTMLImageElement ? el.naturalWidth : 0,
          ),
      )
      .toBeGreaterThan(0);
  });

for (const [reason, invalid] of Object.entries({
  rating: { rating: { rate: 7, count: 1 } },
  title: { title: " " },
  image: { image: "https://" },
}))
  test(`invalid ${reason} shows retry and recovers with a valid product`, async ({
    page,
  }) => {
    await page.route(endpoint, (route) => route.fulfill({ json: products }));
    await page.route(
      endpoint,
      (route) =>
        route.fulfill({
          json: [{ ...products[0], ...invalid }],
        }),
      { times: 1 },
    );
    await page.goto("/");
    await expect(page.getByText("Unable to load products.")).toBeVisible();
    await page.getByRole("button", { name: "Retry" }).click();
    await expect(page.getByRole("article")).toHaveCount(8);
  });

test("design system previews controls, product details and feedback", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/design-system");
  await expect(
    page.getByRole("heading", { name: "Design system" }),
  ).toBeVisible();
  await expect(page.getByText("Brand", { exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Disabled" })).toBeDisabled();
  await page.getByRole("combobox").selectOption("Accessories");
  await expect(page.getByRole("complementary")).toBeVisible();
  const card = page.getByRole("article");
  await expect(card.getByRole("heading")).toHaveText(
    "Everyday canvas backpack",
  );
  await expect(card.getByText("$39.95")).toBeVisible();
  await expect(card.getByText("4.3 (128)")).toBeVisible();
  await expect(card.getByRole("button", { name: "Add to Cart" })).toBeVisible();
  await expect(
    page.getByRole("alert").filter({ hasText: "Unable to load products." }),
  ).toBeVisible();
  await expect(page.getByText("No products found.")).toBeVisible();
  await expect(page.getByLabel("Loading products")).toBeVisible();
});

if (process.env.ROW_THREE)
  test("third row demo shows the banner after product 12 on scroll", async ({
    page,
  }) => {
    await page.route(endpoint, (route) => route.fulfill({ json: products }));
    await page.goto("/");
    await expect(page.getByRole("article")).toHaveCount(8);
    await expect(page.getByRole("complementary")).toHaveCount(0);
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await expect(page.locator("article:has(~ aside)")).toHaveCount(12);
    await expect(page.getByRole("complementary")).toHaveCount(1);
  });

test("extra product metadata does not replace a product with a promotion", async ({
  page,
}) => {
  await page.route(endpoint, (route) =>
    route.fulfill({ json: [{ ...products[0], type: "physical" }] }),
  );
  await page.goto("/");
  await expect(page.getByRole("article").getByRole("heading")).toHaveText(
    "Product 1",
  );
});
