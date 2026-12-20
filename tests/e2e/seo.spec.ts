import { test, expect } from "./fixtures";
import { routes, canonicalOrigin, productionSite } from "./site-data";

for (const route of routes) {
  test(`${route.path}: metadata and environment indexing policy`, async ({ page }) => {
    await page.goto(route.path);
    await expect(page).toHaveTitle(route.title);
    await expect(page.locator("html")).toHaveAttribute("lang", "ru");
    const description = page.locator('head meta[name="description"]');
    await expect(description).toHaveCount(1);
    await expect(description).toHaveAttribute("content", /\S+/);

    const canonical = page.locator('head link[rel="canonical"]');
    await expect(canonical).toHaveCount(1);
    await expect(canonical).toHaveAttribute("href", /^https:\/\//);
    expect(new URL((await canonical.getAttribute("href"))!).href)
      .toBe(new URL(route.path, canonicalOrigin).href);

    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", route.title);
    await expect(page.locator('meta[property="og:description"]'))
      .toHaveAttribute("content", (await description.getAttribute("content"))!);
    const ogUrl = page.locator('meta[property="og:url"]');
    await expect(ogUrl).toHaveAttribute("content", /^https:\/\//);
    expect(new URL((await ogUrl.getAttribute("content"))!).href)
      .toBe(new URL(route.path, canonicalOrigin).href);
    await expect(page.locator('meta[property="og:site_name"]')).toHaveAttribute("content", "Ptich&Co");
    await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute("content", "ru_RU");
    await expect(page.locator('meta[property="og:type"]')).toHaveAttribute("content", "website");
    const ogImage = page.locator('meta[property="og:image"]');
    await expect(ogImage).toHaveAttribute("content", /^https:\/\//);
    const imageURL = new URL((await ogImage.getAttribute("content"))!);
    expect(imageURL.origin).toBe(canonicalOrigin);
    expect(imageURL.pathname).toBe("/opengraph-image.jpg");
    await expect(page.locator('meta[property="og:image:alt"]')).toHaveAttribute("content", /\S+/);
    await expect(page.locator('meta[property="og:image:width"]')).toHaveAttribute("content", "1200");
    await expect(page.locator('meta[property="og:image:height"]')).toHaveAttribute("content", "630");
    await expect(page.locator('link[rel="icon"]')).toHaveAttribute("href", /^\/favicon\.ico(?:\?|$)/);

    // Catalogue and every house remain noindex even in the production site environment.
    const index = productionSite && route.path === "/";
    await expect(page.locator('head meta[name="robots"]'))
      .toHaveAttribute("content", index ? "index, follow" : "noindex, follow");
  });
}

test("SEO assets, robots.txt and sitemap.xml", async ({ page, request }) => {
  await page.goto("/");
  for (const [selector, attribute, contentType] of [
    ['link[rel="icon"]', "href", /^image\//],
    ['meta[property="og:image"]', "content", /^image\/jpeg/],
  ] as const) {
    const asset = page.locator(selector);
    await expect(asset).toHaveAttribute(attribute, /\S+/);
    const assetURL = new URL((await asset.getAttribute(attribute))!, canonicalOrigin);
    // Check the tested deployment, never fetch the live canonical domain.
    const response = await request.get(`${assetURL.pathname}${assetURL.search}`);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toMatch(contentType);
    expect((await response.body()).byteLength).toBeGreaterThan(0);
  }

  const robots = await request.get("/robots.txt");
  expect(robots.status()).toBe(200);
  const rules = await robots.text();
  expect(rules).toMatch(/^User-Agent:\s*\*\s*$/m);
  if (productionSite) {
    expect(rules).toMatch(/^Allow:\s*\/\s*$/m);
    expect(rules).not.toMatch(/^Disallow:\s*\/\s*$/m);
    expect(rules).toContain(`Sitemap: ${canonicalOrigin}/sitemap.xml`);
  } else {
    expect(rules).toMatch(/^Disallow:\s*\/\s*$/m);
    expect(rules).not.toMatch(/^Allow:/m);
    expect(rules).not.toMatch(/^Sitemap:/m);
  }

  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  expect(sitemap.headers()["content-type"]).toContain("xml");
  const xml = await sitemap.text();
  expect(xml).toContain('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">');
  const locations = Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g), (match) => match[1]);
  expect(locations).toEqual(productionSite ? [`${canonicalOrigin}/`] : []);
});
