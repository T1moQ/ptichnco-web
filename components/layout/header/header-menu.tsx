'use client'

import { Menu, X } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/container'
import './header-menu.css'

const navigationItems = [
	{ href: '/', label: 'Главная' },
	{ href: '/cabins', label: 'Наши дома' },
	{ href: '/#activities-heading', label: 'Чем заняться' },
]

export function HeaderMenu() {
	const [phase, setPhase] = useState<'closed' | 'open' | 'closing'>('closed')
	const active = phase !== 'closed'
	const router = useRouter()
	const dialogRef = useRef<HTMLDialogElement>(null)
	const triggerRef = useRef<HTMLButtonElement>(null)
	const closeRef = useRef<HTMLButtonElement>(null)
	const destinationRef = useRef<string | null>(null)

	useEffect(() => {
		if (!active) {
			// Cleanup has unlocked scrolling before Next scrolls to the destination.
			const destination = destinationRef.current
			destinationRef.current = null
			if (destination) router.push(destination)
			return
		}

		const dialog = dialogRef.current
		if (!dialog) return
		const trigger = triggerRef.current
		const body = document.body
		const html = document.documentElement
		const scrollX = window.scrollX
		const scrollY = window.scrollY
		const bodyStyles = {
			position: body.style.position,
			top: body.style.top,
			left: body.style.left,
			width: body.style.width,
			overflow: body.style.overflow,
			paddingRight: body.style.paddingRight,
		}
		const htmlOverflow = html.style.overflow
		const scrollbarWidth = window.innerWidth - html.clientWidth
		const paddingRight = Number.parseFloat(getComputedStyle(body).paddingRight)

		// Fixed-body locking also covers mobile Safari. Restore only our properties.
		Object.assign(body.style, {
			position: 'fixed',
			top: `${-scrollY}px`,
			left: `${-scrollX}px`,
			width: '100%',
			overflow: 'hidden',
			paddingRight: `${paddingRight + scrollbarWidth}px`,
		})
		html.style.overflow = 'hidden'
		if (!dialog.open) dialog.showModal()
		closeRef.current?.focus({ preventScroll: true })

		return () => {
			dialog.close()
			Object.assign(body.style, bodyStyles)
			html.style.overflow = htmlOverflow
			window.scrollTo({ left: scrollX, top: scrollY, behavior: 'instant' })
			if (trigger?.isConnected) trigger.focus({ preventScroll: true })
		}
	}, [active, router])

	useEffect(() => {
		if (phase !== 'closing') return
		const reducedMotion = window.matchMedia(
			'(prefers-reduced-motion: reduce)',
		).matches
		// Keep the dialog modal and scroll-locked until its exit completes.
		// Match header-menu.css; a timer also works in inactive tabs.
		const timer = window.setTimeout(
			() => setPhase('closed'),
			reducedMotion ? 0 : 280,
		)
		return () => window.clearTimeout(timer)
	}, [phase])

	function closeMenu() {
		setPhase((current) => (current === 'closed' ? current : 'closing'))
	}

	function navigate(href: string) {
		destinationRef.current = href
		closeMenu()
	}

	return (
		<div className="relative justify-self-start">
			<button
				ref={triggerRef}
				type="button"
				aria-label="Открыть меню"
				aria-haspopup="dialog"
				aria-expanded={active}
				aria-controls="header-navigation"
				onClick={() => setPhase('open')}
				className="flex size-11 cursor-pointer items-center justify-center text-(--header-control-color) lg:size-14"
			>
				<Menu
					size={40}
					strokeWidth={2}
					aria-hidden="true"
					focusable="false"
					className="shrink-0 lg:size-14"
				/>
			</button>
			<dialog
				ref={dialogRef}
				id="header-navigation"
				aria-label="Меню сайта"
				className="header-menu"
				data-phase={phase}
				onKeyDown={(event) => {
					if (event.key !== 'Tab') return

					const dialog = event.currentTarget
					const first = closeRef.current
					const last = dialog.querySelector<HTMLAnchorElement>(
						'.header-menu__links li:last-child a',
					)

					if (!first || !last) return

					const focused = document.activeElement

					if (event.shiftKey && (focused === first || focused === dialog)) {
						event.preventDefault()
						last.focus()
					} else if (
						!event.shiftKey &&
						(focused === last || focused === dialog)
					) {
						event.preventDefault()
						first.focus()
					}
				}}
				onCancel={(event) => {
					event.preventDefault()
					closeMenu()
				}}
			>
				<div className="header-menu__watermark" aria-hidden="true">
					<Image
						src="/images/brand/logo.svg"
						alt=""
						fill
						sizes="100vw"
						className="object-contain"
					/>
				</div>
				<Container className="relative z-10 flex max-w-none shrink-0 items-center justify-between gap-(--space-medium) py-6 lg:py-(--space-medium)">
					<button
						ref={closeRef}
						type="button"
						aria-label="Закрыть меню"
						onClick={closeMenu}
						className="flex size-11 shrink-0 cursor-pointer items-center justify-center lg:size-14"
					>
						<X size={40} strokeWidth={2} aria-hidden="true" focusable="false" />
					</button>
					<Button
						href="/cabins#booking"
						onNavigate={(event) => {
							event.preventDefault()
							navigate('/cabins#booking')
						}}
						className="rounded-lg [--action-background:var(--foreground)]"
					>
						Забронировать
					</Button>
				</Container>
				<nav
					aria-label="Основная навигация"
					className="header-menu__navigation"
				>
					<ul className="header-menu__links text-heading-2">
						{navigationItems.map(({ href, label }) => (
							<li key={href}>
								<Link
									href={href}
									onNavigate={(event) => {
										event.preventDefault()
										navigate(href)
									}}
									className="header-menu__link"
								>
									{label}
								</Link>
							</li>
						))}
					</ul>
				</nav>
			</dialog>
		</div>
	)
}
