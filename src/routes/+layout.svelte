<script lang="ts">
	import './layout.css';
	import type { Path } from '$app/types';
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import favicon from '#lib/assets/favicon.svg';
	import { m } from '#lib/paraglide/messages.js';
	import {
		baseLocale,
		deLocalizeHref,
		getLocale,
		localizeHref,
		locales
	} from '#lib/paraglide/runtime.js';
	import { ADSENSE_ID, GTM_ID, SITE_NAME, SITE_URL } from '#lib/site.ts';
	import BackToTop from '#lib/components/BackToTop.svelte';
	import SiteFooter from '#lib/components/SiteFooter.svelte';
	import SiteHeader from '#lib/components/SiteHeader.svelte';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	// The page's address without the language prefix, and the languages it exists in.
	const path = $derived(deLocalizeHref(page.url.pathname));
	const alternates = $derived(
		locales.filter((l) => !page.data.availableLocales || page.data.availableLocales.includes(l))
	);
	const href = (locale: string) => SITE_URL + localizeHref(path, { locale: locale as never });
	const description = $derived(page.data.post?.description ?? m.site_description());
</script>

<svelte:head>
	<link rel="icon" href={favicon} type="image/svg+xml" />
	<link rel="icon" href="/favicon.ico" sizes="32x32" />
	<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
	<meta name="description" content={description} />
	<link rel="canonical" href={href(getLocale())} />
	{#each alternates as locale (locale)}
		<link rel="alternate" hreflang={locale} href={href(locale)} />
	{/each}
	{#if alternates.length > 1}
		<link rel="alternate" hreflang="x-default" href={href(baseLocale)} />
	{/if}
	<link
		rel="alternate"
		type="application/rss+xml"
		title={SITE_NAME}
		href={resolve(localizeHref('/rss.xml') as Path)}
	/>
	{#if import.meta.env.PROD}
		<!-- Google Tag Manager and AdSense, production only. -->
		{@html `<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');</script>`}
		<script
			async
			src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client={ADSENSE_ID}"
			crossorigin="anonymous"
		></script>
	{/if}
</svelte:head>

{#if import.meta.env.PROD}
	<noscript>
		<iframe
			title="Google Tag Manager"
			src="https://www.googletagmanager.com/ns.html?id={GTM_ID}"
			height="0"
			width="0"
			style="display:none;visibility:hidden"
		></iframe>
	</noscript>
{/if}

<div class="flex min-h-dvh flex-col">
	<SiteHeader />
	<div class="flex-1">
		{@render children()}
	</div>
	<SiteFooter />
</div>
<BackToTop />
