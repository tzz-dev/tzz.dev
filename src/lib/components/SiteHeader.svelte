<script lang="ts">
	import { afterNavigate } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { m } from '#lib/paraglide/messages.js';
	import { deLocalizeHref, localizeHref } from '#lib/paraglide/runtime.js';
	import { Button } from '@ui-sdk/svelte/button';
	import {
		NavigationMenu,
		NavigationMenuItem,
		NavigationMenuLink,
		NavigationMenuList
	} from '@ui-sdk/svelte/navigation-menu';
	import LinkButton from '#lib/components/LinkButton.svelte';
	import { SITE_NAME } from '#lib/site.ts';

	// Path without the locale prefix, used to find the current section.
	const path = $derived(deLocalizeHref(page.url.pathname));
	// Home is only `/`; every other section owns its subtree. Posts live at the top level
	// (`/tool/hugo/...`), so anything that isn't one of the introduction pages belongs to the blog.
	const intro = ['/projects', '/profile', '/contact', '/privacy'];
	const inIntro = (to: string) => path === to || path.startsWith(to + '/');
	const links = $derived([
		{ label: m.nav_home(), to: '/', current: path === '/' },
		{ label: m.nav_projects(), to: '/projects', current: inIntro('/projects') },
		{ label: m.nav_profile(), to: '/profile', current: inIntro('/profile') },
		{
			label: m.nav_blog(),
			to: '/blog',
			current: path !== '/' && !intro.some((to) => inIntro(to))
		}
	]);
	// The header button is the way to the contact page on wide screens; on phones it is hidden, so the
	// menu lists the page too.
	const mobileLinks = $derived([
		...links,
		{ label: m.nav_contact(), to: '/contact', current: inIntro('/contact') }
	]);

	let open = $state(false);
	// A new page closes the phone menu.
	afterNavigate(() => (open = false));
</script>

<header class="site" class:open>
	<div class="wrap header-in">
		<a class="brand" href={resolve(localizeHref('/'))} aria-label={SITE_NAME}>
			<span class="brand-mark" aria-hidden="true">T</span>
			<span class="brand-name">Tzz<em>.</em>Dev</span>
		</a>
		<NavigationMenu class="main" aria-label={m.nav_main()}>
			<NavigationMenuList>
				{#each links as link (link.to)}
					<NavigationMenuItem>
						<NavigationMenuLink href={resolve(localizeHref(link.to))} current={link.current}>
							{link.label}
						</NavigationMenuLink>
					</NavigationMenuItem>
				{/each}
			</NavigationMenuList>
		</NavigationMenu>
		<LinkButton class="header-cta" variant="solid" href={resolve(localizeHref('/contact'))}>
			{m.nav_contact_cta()}
		</LinkButton>
		<Button
			class="menu-btn"
			aria-expanded={open}
			aria-controls="mobileNav"
			aria-label={open ? m.nav_menu_close() : m.nav_menu_open()}
			onclick={() => (open = !open)}
		>
			<svg
				width="22"
				height="22"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
				stroke-linecap="round"
				aria-hidden="true"
			>
				<path d="M4 7h16M4 12h16M4 17h16" />
			</svg>
		</Button>
	</div>
	<nav class="mobile-nav" id="mobileNav" aria-label={m.nav_main()}>
		<ul>
			{#each mobileLinks as link (link.to)}
				<li>
					<a href={resolve(localizeHref(link.to))} aria-current={link.current ? 'page' : undefined}>
						{link.label}
					</a>
				</li>
			{/each}
		</ul>
	</nav>
</header>
