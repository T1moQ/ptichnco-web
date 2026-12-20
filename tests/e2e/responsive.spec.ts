import { test, expect } from "./fixtures";
import { routes, missingRoutes, notFoundHeading } from "./site-data";

const pages = [
  ...routes,
  ...missingRoutes.map((path) => ({ path, heading: notFoundHeading })),
];

for (const route of pages) {
  test(`${route.path}: no horizontal page overflow`, async ({ page }) => {
    await page.goto(route.path);
    await expect(page.getByRole("heading", { level: 1, name: route.heading, exact: true })).toBeVisible();
    await page.evaluate(() => document.fonts.ready);

    // Reuse the page to exercise ResizeObserver/breakpoint changes in both directions.
    for (const width of [320, 390, 768, 1440, 320]) {
      await test.step(`${width}px`, async () => {
        await page.setViewportSize({ width, height: 900 });
        const overflow = () => page.evaluate(() => {
          const viewport = document.documentElement.clientWidth;
          return Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) - viewport;
        });
        await expect.poll(overflow, { message: `${route.path} must fit ${width}px` }).toBeLessThanOrEqual(1);
        await page.getByRole("contentinfo").scrollIntoViewIfNeeded();
        await expect.poll(overflow).toBeLessThanOrEqual(1);
        await page.evaluate(() => window.scrollTo(0, 0));

        if (!missingRoutes.includes(route.path)) {
          await page.getByRole("button", { name: "Открыть меню" }).click();
          const menu = page.getByRole("dialog", { name: "Меню сайта" });
          await expect(menu).toBeVisible();
          await expect.poll(() => menu.evaluate((element) =>
            element.scrollWidth - element.clientWidth,
          )).toBeLessThanOrEqual(1);
          await expect(menu.getByRole("link", { name: "Чем заняться", exact: true })).toBeInViewport();
          await page.keyboard.press("Escape");
          await expect(menu).toBeHidden();
          await expect.poll(overflow).toBeLessThanOrEqual(1);
        }
      });
    }
  });
}
