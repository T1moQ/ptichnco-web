import { test, expect, expectImageLoaded } from "./fixtures";

// Current approved UI labels and draft media states in amenities-data.ts.
const amenities = [
  { title: "Тишина и покой", description: "Время для отдыха без спешки, в своём ритме.", alt: "Кровать с зелёным покрывалом в деревянном интерьере при тёплом свете ламп", photo: true },
  { title: "Заботливый персонал", description: "Внимание к гостям и простое человеческое общение.", alt: "Временная заглушка фотографии: заботливый персонал", photo: false },
  { title: "Шикарные виды", description: "Горы и природа Алтая — часть впечатлений от поездки.", alt: "Горные склоны, река и низкие облака над долиной Алтая", photo: true },
  { title: "Уютные дома", description: "Место, где можно устроиться поудобнее и отдохнуть.", alt: "Деревянный обеденный стол у окна с бело-голубыми шторами", photo: true },
  { title: "Бесплатный Wi-Fi", description: "Возможность оставаться на связи во время отдыха.", alt: "Временная заглушка фотографии: бесплатный Wi-Fi", photo: false },
  { title: "Вкуснейшие завтраки", description: "Неспешное начало дня за завтраком.", alt: "Временная заглушка фотографии: завтраки", photo: false },
  { title: "Тёплая атмосфера", description: "Простые моменты, из которых складывается отдых.", alt: "Сервированный стол при свечах у окон с видом на территорию", photo: true },
];

// One catalogue and one instance of the shared house template cover both placements.
for (const path of ["/cabins", "/cabins/provence"]) {
  test(`${path}: amenities update selection, text and media`, async ({ page }) => {
    await page.goto(path);
    const section = page.getByRole("region", { name: "Включенные удобства" });
    const controls = section.getByRole("group", { name: "Включенные удобства" });
    await expect(controls.getByRole("button")).toHaveCount(amenities.length);
    await expect(controls.getByRole("button", { name: amenities[0].title, exact: true }))
      .toHaveAttribute("aria-pressed", "true");

    for (const [index, amenity] of amenities.entries()) {
      await test.step(amenity.title, async () => {
        const button = controls.getByRole("button", { name: amenity.title, exact: true });
        if (index % 2 === 0) {
          await button.click();
        } else {
          await button.focus();
          await button.press("Enter");
        }
        await expect(button).toHaveAttribute("aria-pressed", "true");
        await expect(controls.getByRole("button", { pressed: true })).toHaveCount(1);
        await expect(section.getByRole("heading", { level: 3 })).toHaveCount(1);
        await expect(section.getByRole("heading", { name: amenity.title, exact: true })).toBeVisible();
        await expect(section.getByText(amenity.description, { exact: true })).toBeVisible();
        const image = section.getByRole("img", { name: amenity.alt, exact: true });
        await expect(image).toBeVisible();
        if (amenity.photo) {
          await expectImageLoaded(image);
          await expect(section.getByText("Фотография появится позже", { exact: true })).toHaveCount(0);
        } else {
          await expect(section.getByText("Фотография появится позже", { exact: true })).toBeVisible();
        }
      });
    }

    await controls.getByRole("button", { name: amenities[0].title, exact: true }).click();
    await expect(controls.getByRole("button", { pressed: true })).toHaveAccessibleName(amenities[0].title);
    await expectImageLoaded(section.getByRole("img", { name: amenities[0].alt, exact: true }));
  });
}
