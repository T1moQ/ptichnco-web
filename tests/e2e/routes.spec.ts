import { test, expect, expectImagesLoaded } from "./fixtures";
import { routes, missingRoutes, notFoundHeading } from "./site-data";

for (const route of routes) {
  test(`${route.path}: HTTP 200, content and images`, async ({ page }) => {
    const response = await page.goto(route.path);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    await expect(page.getByRole("heading", { level: 1, name: route.heading, exact: true })).toBeVisible();
    await expect(page.getByRole("banner")).toBeVisible();
    await expect(page.getByRole("contentinfo")).toBeVisible();
    await expectImagesLoaded(page.locator("body"));
  });
}

for (const path of missingRoutes) {
  test(`${path}: HTTP 404 and return home`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(404);
    // Unknown cabin HTML may hydrate the not-found boundary: assert the rendered UI.
    await expect(page.getByRole("heading", { level: 1, name: notFoundHeading })).toBeVisible();
    await expect(page).toHaveTitle("Страница не найдена | Ptich&Co");
    await expect(page.getByRole("banner")).toHaveCount(0);
    await expect(page.getByRole("contentinfo")).toBeVisible();
    await expect(page.locator('meta[name="robots"][content*="noindex"]').first()).toBeAttached();
    await expectImagesLoaded(page.locator("body"));
    const home = page.getByRole("link", { name: "На главную", exact: true });
    await expect(home).toHaveAttribute("href", "/");
    await home.click();
    await expect(page).toHaveURL((url) => url.pathname === "/" && !url.hash);
    await expect(page.getByRole("heading", { level: 1, name: routes[0].heading })).toBeVisible();
  });
}
