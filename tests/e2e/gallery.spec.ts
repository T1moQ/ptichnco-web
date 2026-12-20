import type { Locator } from '@playwright/test'
import { test, expect, expectImageLoaded, expectImagesLoaded } from './fixtures'
import { cabins } from './site-data'

async function checkSlider(track: Locator, status: Locator, count: number) {
	await expect(track).toHaveAttribute('tabindex', '0')
	await expect(track).toHaveAccessibleName(
		/Для пролистывания используйте стрелки/,
	)
	await track.scrollIntoViewIfNeeded()
	await track.focus()
	await expect(track).toBeFocused()

	async function checkSlide(index: number) {
		await expect(status).toHaveText(`Фото ${index + 1} из ${count}`)
		// Measure before scrolling/loading the image, so the helper cannot mask a broken control.
		await expect
			.poll(() =>
				track.evaluate((element) =>
					Math.round(element.scrollLeft / element.clientWidth),
				),
			)
			.toBe(index)
		const image = track.getByRole('img').nth(index)
		await expect(image).toBeInViewport()
		await expectImageLoaded(image)
	}

	await checkSlide(0)
	for (let index = 1; index < count; index++) {
		await track.press('ArrowRight')
		await checkSlide(index)
	}
	await track.press('ArrowRight')
	await checkSlide(count - 1)
	await track.press('ArrowLeft')
	await checkSlide(count - 2)
	await track.press('Home')
	await checkSlide(0)
	await track.press('ArrowLeft')
	await checkSlide(0)
	await track.press('End')
	await checkSlide(count - 1)
}

for (const cabin of cabins) {
	test(`${cabin.name}: catalogue composition and detail gallery`, async ({
		page,
	}) => {
		const mobile = page.viewportSize()!.width < 1024
		const galleryName = new RegExp(`^Фотографии дома «${cabin.name}»[.]`)

		await page.goto('/cabins')
		const catalogueSection = page.getByRole('region', {
			name: cabin.name,
			exact: true,
		})
		const catalogueTrack = catalogueSection.getByRole('list', {
			name: galleryName,
		})
		await expect(catalogueTrack.getByRole('img')).toHaveCount(
			cabin.cataloguePhotos,
		)
		if (mobile && cabin.catalogueSlider) {
			await checkSlider(
				catalogueTrack,
				catalogueSection.getByRole('status'),
				cabin.cataloguePhotos,
			)
		} else {
			await expect(catalogueTrack).not.toHaveAttribute('tabindex', '0')
			await expect(catalogueSection.getByRole('status')).toBeHidden()
			await expectImagesLoaded(catalogueTrack)
		}

		await page.goto(`/cabins/${cabin.slug}`)
		const hero = page.getByRole('region', { name: cabin.name, exact: true })
		const heroTrack = hero.getByRole('list', { name: galleryName })
		await expect(heroTrack.getByRole('img')).toHaveCount(
			mobile ? cabin.detailPhotos : 1,
		)
		if (mobile && cabin.detailPhotos > 1) {
			await checkSlider(heroTrack, hero.getByRole('status'), cabin.detailPhotos)
		} else {
			await expect(heroTrack).not.toHaveAttribute('tabindex', '0')
			await expect(hero.getByRole('status')).toBeHidden()
			await expectImagesLoaded(heroTrack)
		}

		const miniGallery = page.getByRole('region', {
			name: `Фотографии дома «${cabin.name}»`,
			exact: true,
		})
		if (!mobile && cabin.detailPhotos > 1) {
			await expect(miniGallery.getByRole('img')).toHaveCount(
				cabin.detailPhotos - 1,
			)
			await expectImagesLoaded(miniGallery)
		} else {
			await expect(miniGallery).toBeHidden()
		}
	})
}
