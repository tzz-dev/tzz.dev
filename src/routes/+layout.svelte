<script lang="ts">
	import './layout.css';
	import type { Path } from '$app/types';
	import { resolve } from '$app/paths';
	import favicon from '#lib/assets/favicon.svg';
	import { localizeHref } from '#lib/paraglide/runtime.js';
	import { GA_ID, SITE_NAME } from '#lib/site.ts';
	import SiteFooter from '#lib/components/SiteFooter.svelte';
	import SiteHeader from '#lib/components/SiteHeader.svelte';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<link
		rel="alternate"
		type="application/rss+xml"
		title={SITE_NAME}
		href={resolve(localizeHref('/rss.xml') as Path)}
	/>
	{#if import.meta.env.PROD}
		<!-- Google Analytics, production only. GA4 records client-side navigations itself. -->
		<script async src="https://www.googletagmanager.com/gtag/js?id={GA_ID}"></script>
		{@html `<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA_ID}');</script>`}
	{/if}
</svelte:head>

<div class="flex min-h-dvh flex-col">
	<SiteHeader />
	<div class="flex-1">
		{@render children()}
	</div>
	<SiteFooter />
</div>
