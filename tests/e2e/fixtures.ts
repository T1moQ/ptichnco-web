import { test as base, expect, type Locator } from "@playwright/test";

export const test = base.extend<{ runtimeErrors: void }>({
  runtimeErrors: [async ({ page }, use, testInfo) => {
    const errors: string[] = [];
    const collect = (error: Error) => errors.push(error.stack ?? error.message);
    page.on("pageerror", collect);
    await use();
    page.off("pageerror", collect);
    if (errors.length) {
      await testInfo.attach("unhandled-javascript-errors", {
        body: JSON.stringify(errors, null, 2),
        contentType: "application/json",
      });
    }
    expect(errors, "Unhandled JavaScript errors during this scenario").toEqual([]);
  }, { auto: true }],
});

export { expect };

export async function expectImageLoaded(image: Locator) {
  await image.scrollIntoViewIfNeeded();
  await expect(image).toHaveJSProperty("complete", true);
  await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth), {
    message: "Image should decode successfully, including lazy-loaded photos",
  }).toBeGreaterThan(0);
}

export async function expectImagesLoaded(root: Locator) {
  // CSS visibility excludes mobile/desktop alternatives and Next's cached hidden pages.
  // Scrolling each image into view also exercises lazy loading and scrollable galleries.
  const images = root.locator("img:visible");
  await expect(images.first()).toBeVisible();
  for (let index = 0; index < await images.count(); index++) {
    await expectImageLoaded(images.nth(index));
  }
}
