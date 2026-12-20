import { test, expect } from './fixtures'
import { cabins, routes } from './site-data'

test('Menu: keyboard focus, Escape and close button', async ({ page }) => {
	await page.goto('/')
	const trigger = page.getByRole('button', {
		name: 'Открыть меню',
		exact: true,
		includeHidden: true,
	})
	const dialog = page.getByRole('dialog', { name: 'Меню сайта' })
	const close = dialog.getByRole('button', { name: 'Закрыть меню' })
	await trigger.focus()
	await trigger.press('Enter')
	await expect(dialog).toBeVisible()
	await expect(trigger).toHaveAttribute('aria-expanded', 'true')
	await expect(close).toBeFocused()
	await page.keyboard.press('Shift+Tab')
	await expect(
		dialog.getByRole('link', { name: 'Чем заняться', exact: true }),
	).toBeFocused()
	await page.keyboard.press('Tab')
	await expect(close).toBeFocused()
	await page.keyboard.press('Escape')
	await expect(dialog).toBeHidden()
	await expect(trigger).toBeFocused()
	await expect(trigger).toHaveAttribute('aria-expanded', 'false')
	await expect(page.locator('body')).not.toHaveCSS('position', 'fixed')
	await trigger.click()
	await expect(dialog).toBeVisible()
	await close.click()
	await expect(dialog).toBeHidden()
	await expect(trigger).toBeFocused()
})

for (const destination of [
	{ name: 'Главная', href: '/', heading: routes[0].heading },
	{ name: 'Наши дома', href: '/cabins', heading: routes[1].heading },
	{
		name: 'Чем заняться',
		href: '/#activities-heading',
		heading: /А если всё-таки захочется приключений/,
	},
]) {
	test(`Menu navigates to ${destination.name}`, async ({ page }) => {
		await page.goto('/cabins/provence')
		await page.getByRole('button', { name: 'Открыть меню' }).click()
		const dialog = page.getByRole('dialog', { name: 'Меню сайта' })
		await expect(dialog).toBeVisible()
		const link = dialog
			.getByRole('navigation', { name: 'Основная навигация' })
			.getByRole('link', { name: destination.name, exact: true })
		await expect(link).toHaveAttribute('href', destination.href)
		await link.click()
		await expect(page).toHaveURL(
			(url) => `${url.pathname}${url.hash}` === destination.href,
		)
		await expect(dialog).toBeHidden()
		const heading = page.getByRole('heading', { name: destination.heading })
		await expect(heading).toBeVisible()
		if (destination.href.includes('#')) await expect(heading).toBeInViewport()
		await expect(page.locator('body')).not.toHaveCSS('position', 'fixed')
	})
}

test('Header logo returns home on desktop and is hidden on mobile', async ({
	page,
}) => {
	await page.goto('/cabins')
	const logo = page.getByRole('banner').getByRole('link', {
		name: 'Ptich&Co — главная',
		includeHidden: true,
	})
	if (page.viewportSize()!.width < 1024) {
		await expect(logo).toBeHidden()
	} else {
		await logo.click()
		await expect(page).toHaveURL((url) => url.pathname === '/')
		await expect(
			page.getByRole('heading', { level: 1, name: routes[0].heading }),
		).toBeVisible()
	}
})

test('Footer: catalogue link and contact destinations', async ({ page }) => {
	await page.goto('/')
	const footer = page.getByRole('contentinfo')
	await expect(
		footer.getByRole('link', { name: '+7 913 239 69 03', exact: true }),
	).toHaveAttribute('href', 'tel:+79132396903')
	await expect(
		footer.getByRole('link', { name: 'ptich.n.co@yandex.ru', exact: true }),
	).toHaveAttribute('href', 'mailto:ptich.n.co@yandex.ru')
	// Other footer labels and social marks currently have no links; do not invent destinations.
	await footer
		.getByRole('navigation', { name: 'Навигация в подвале' })
		.getByRole('link', { name: 'Домики', exact: true })
		.click()
	await expect(page).toHaveURL((url) => url.pathname === '/cabins')
	await expect(
		page.getByRole('heading', { level: 1, name: routes[1].heading }),
	).toBeVisible()
})

test('Home catalogue CTA and all house detail links, including browser Back', async ({
	page,
}) => {
	await page.goto('/')
	await page
		.getByRole('link', { name: 'Смотреть все дома', exact: true })
		.click()
	await expect(page).toHaveURL((url) => url.pathname === '/cabins')
	for (const cabin of cabins) {
		await test.step(cabin.name, async () => {
			const section = page.getByRole('region', {
				name: cabin.name,
				exact: true,
			})
			const details = section.getByRole('link', {
				name: 'Подробнее о доме',
				exact: true,
			})
			await expect(details).toHaveAttribute('href', `/cabins/${cabin.slug}`)
			await details.click()
			await expect(page).toHaveURL(
				(url) => url.pathname === `/cabins/${cabin.slug}`,
			)
			await expect(
				page.getByRole('heading', { level: 1, name: cabin.name, exact: true }),
			).toBeVisible()
			await page.goBack()
			await expect(page).toHaveURL((url) => url.pathname === '/cabins')
			await expect(
				section.getByRole('heading', { name: cabin.name, exact: true }),
			).toBeVisible()
		})
	}
})
