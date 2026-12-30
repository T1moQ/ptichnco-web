import { test, expect } from "./fixtures";
import { cabins } from "./site-data";

const characteristics = [
  "Площадь с учётом второго этажа — 35 м²",
  "Максимальное количество гостей — 4",
  "Спальные места — 2",
  "Санузел с душем, массажной зоной для стоп и тёплым полом",
  "Косметические принадлежности и полотенца",
  "Холодильник",
  "Электрочайник",
  "СВЧ-печь",
  "Набор посуды",
  "Терраса-балкончик",
];

// Content must be available in the server-rendered page without hydration.
test.use({ javaScriptEnabled: false });

for (const cabin of cabins) {
  test(`${cabin.name}: server-rendered characteristics and registry link`, async ({ page }) => {
    const response = await page.goto(`/cabins/${cabin.slug}`);
    expect(response?.status()).toBe(200);
    const about = page.getByRole("region", { name: "О доме", exact: true });
    await expect(about.getByRole("heading", { name: "Характеристики", exact: true })).toBeVisible();
    const items = about.getByRole("listitem");
    await expect(items).toHaveText(characteristics);

    const footer = page.getByRole("contentinfo");
    await expect(footer.getByText("Номер реестровой записи —", { exact: false })).toBeVisible();
    const registry = footer.getByRole("link", { name: "C042025013826", exact: true });
    await expect(registry).toHaveAttribute("href", "https://tourism.fsa.gov.ru/ru/resorts/hotels/58267f3f-bed3-11f0-bb08-b76a90f5febd/about-resort");
    await expect(registry).toHaveAttribute("target", "_blank");
    await expect(registry).toHaveAttribute("rel", "noopener noreferrer");
    await expect(registry).toHaveCSS("white-space", "nowrap");
    await page.evaluate(() => document.fonts.ready);

    for (const width of [320, 375, 768, 1440]) {
      await test.step(`${width}px: content fits the viewport`, async () => {
        await page.setViewportSize({ width, height: 900 });
        for (const section of [about, footer]) {
          await section.scrollIntoViewIfNeeded();
          await expect.poll(() => section.evaluate((element) =>
            element.scrollWidth - element.clientWidth,
          )).toBeLessThanOrEqual(1);
        }
        await expect.poll(() => page.evaluate(() =>
          Math.max(document.documentElement.scrollWidth, document.body.scrollWidth)
            - document.documentElement.clientWidth,
        )).toBeLessThanOrEqual(1);
        await expect(registry).toBeInViewport();
        await registry.focus();
        await expect(registry).toBeFocused();
        await expect(registry).toHaveCSS("outline-style", "solid");
        await expect(registry).toHaveCSS("outline-width", "2px");
      });
    }
  });
}
