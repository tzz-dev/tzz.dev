<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { m } from '#lib/paraglide/messages.js';
	import {
		deLocalizeHref,
		extractLocaleFromUrl,
		localizeHref,
		locales
	} from '#lib/paraglide/runtime.js';
	import {
		NavigationMenu,
		NavigationMenuItem,
		NavigationMenuLink,
		NavigationMenuList
	} from '@ui-sdk/svelte/navigation-menu';
	import {
		Menu,
		MenuContent,
		MenuItemIndicator,
		MenuRadioGroup,
		MenuRadioItem,
		MenuTrigger
	} from '@ui-sdk/svelte/menu';
	import { GITHUB_URL, SITE_NAME, TWITTER_URL } from '#lib/site.ts';
	import Logo from '#lib/components/Logo.svelte';

	const names = { en: 'English', ja: '日本語', 'zh-CN': '简体中文' } as const;

	// Path without the locale prefix, used to find the current section.
	const path = $derived(deLocalizeHref(page.url.pathname));
	const currentLocale = $derived(extractLocaleFromUrl(page.url.href));

	// A page can limit the switcher to the languages it exists in (e.g. a post without a translation).
	const availableLocales = $derived(
		locales.filter(
			(locale) => !page.data.availableLocales || page.data.availableLocales.includes(locale)
		)
	);

	// A full page load, so every message and the page data are rebuilt in the new language.
	function switchLocale(value: string) {
		const locale = locales.find((l) => l === value);
		if (!locale || locale === currentLocale) return;
		window.location.assign(resolve(localizeHref(page.url.pathname, { locale })));
	}

	const links = $derived([
		{ label: m.nav_home(), to: '/', current: path === '/' },
		{ label: m.nav_blog(), to: '/blog', current: path !== '/' }
	]);
</script>

<header class="sticky top-0 z-10 bg-(--canvas)">
	<div class="@container site-container flex h-16 items-center justify-between">
		<div class="flex items-center">
			<a
				href={resolve(localizeHref('/'))}
				aria-label={SITE_NAME}
				class="block size-[42px] text-(--ui-foreground)"
			>
				<Logo />
			</a>
			<!-- The nav's left edge lines up with the left edge of the page content (a 64rem column centred
			     under this bar), which is 50cqw - 512px from the bar's left. The slogan fills the space
			     between the logo and the nav, so it only shows when at least ~120px is left for it. -->
			<p
				class="ml-6 hidden w-[calc(50cqw_-_602px)] shrink-0 text-[13px] leading-snug text-(--ui-muted-foreground) @min-[1440px]:block"
			>
				{m.site_slogan()}
			</p>
			<NavigationMenu
				aria-label={m.nav_main()}
				class="ml-[max(1rem,calc(50cqw_-_554px))] sm:ml-[max(1.5rem,calc(50cqw_-_554px))] @min-[1440px]:ml-6"
			>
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
		</div>

		<div class="flex items-center gap-2 sm:gap-4">
			<Menu>
				<MenuTrigger aria-label={m.nav_language()}>
					{currentLocale ? names[currentLocale] : ''}
				</MenuTrigger>
				<MenuContent>
					<MenuRadioGroup name="language" defaultValue={currentLocale} onValueChange={switchLocale}>
						{#each availableLocales as locale (locale)}
							<MenuRadioItem value={locale} lang={locale}>
								<MenuItemIndicator />
								{names[locale]}
							</MenuRadioItem>
						{/each}
					</MenuRadioGroup>
				</MenuContent>
			</Menu>

			<!-- eslint-disable svelte/no-navigation-without-resolve -- the next two links are external -->
			<a
				href={GITHUB_URL}
				target="_blank"
				rel="noreferrer"
				aria-label="GitHub"
				class="inline-flex size-8 items-center justify-center border border-(--ui-foreground) text-(--ui-foreground) transition-colors outline-none hover:bg-[color-mix(in_oklab,var(--ui-foreground)_6%,transparent)] hover:text-(--ui-foreground) focus-visible:ring-3 focus-visible:ring-[color-mix(in_oklab,var(--ui-foreground)_30%,transparent)]"
			>
				<svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
					<path
						fill-rule="evenodd"
						clip-rule="evenodd"
						d="M8 .13c-4.42 0-8 3.6-8 8.07 0 3.57 2.3 6.58 5.47 7.65.4.08.55-.17.55-.39L6 13.96c-2.23.49-2.7-.95-2.7-.95-.35-.94-.88-1.18-.88-1.18-.73-.5.05-.5.05-.5.8.06 1.23.84 1.23.84.72 1.22 1.87.88 2.33.66.07-.52.28-.88.5-1.08-1.77-.19-3.64-.88-3.64-3.98 0-.88.32-1.6.82-2.16-.07-.2-.35-1.03.08-2.14 0 0 .68-.21 2.2.83a7.7 7.7 0 0 1 4 0c1.53-1.04 2.2-.83 2.2-.83.45 1.11.17 1.94.09 2.14.52.56.82 1.28.82 2.16 0 3.1-1.87 3.78-3.66 3.98.3.26.54.74.54 1.5v2.21c0 .22.14.47.54.4A8.1 8.1 0 0 0 16 8.2 8 8 0 0 0 8 .13"
					/>
				</svg>
			</a>

			<a
				href={TWITTER_URL}
				target="_blank"
				rel="noreferrer"
				aria-label="X"
				class="inline-flex size-8 items-center justify-center border border-(--ui-foreground) text-(--ui-foreground) transition-colors outline-none hover:bg-[color-mix(in_oklab,var(--ui-foreground)_6%,transparent)] hover:text-(--ui-foreground) focus-visible:ring-3 focus-visible:ring-[color-mix(in_oklab,var(--ui-foreground)_30%,transparent)]"
			>
				<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
					<path
						d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
					/>
				</svg>
			</a>
			<!-- eslint-enable svelte/no-navigation-without-resolve -->
		</div>
	</div>
	<div class="site-container" aria-hidden="true">
		<div class="h-px bg-[color-mix(in_oklab,var(--ui-foreground)_30%,var(--canvas))]"></div>
	</div>
</header>
