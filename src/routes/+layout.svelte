<script lang="ts">
	import './layout.css';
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
	import {
		ADSENSE_ID,
		GTM_ID,
		OG_IMAGE,
		SITE_NAME,
		SITE_URL,
		TWITTER_HANDLE,
		urlFor
	} from '#lib/site.ts';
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
	const href = (locale: string) => urlFor(path, locale as never);
	const description = $derived(page.data.post?.description ?? m.site_description());

	// Share card (Open Graph / Twitter): the title of whatever page this is.
	const ogLocales = { ja: 'ja_JP', 'zh-CN': 'zh_CN', en: 'en_US' } as const;
	const ogTitle = $derived(
		page.data.post?.title ??
			page.data.section?.name ??
			page.data.tag?.name ??
			(page.route.id === '/blog'
				? m.nav_blog()
				: page.route.id === '/projects'
					? m.nav_projects()
					: page.route.id === '/profile'
						? m.nav_profile()
						: page.route.id === '/contact'
							? m.nav_contact()
							: page.route.id === '/tags'
								? m.tags_title()
								: SITE_NAME)
	);
	const post = $derived(page.data.post);
	const absolute = (url: string) => (/^https?:\/\//.test(url) ? url : SITE_URL + url);
	// A post's own `image`, else the card drawn for it at build time, else the site card.
	const ogImage = $derived(
		absolute(post?.image ?? (post ? localizeHref(`/og/${post.slug}/image.png`) : OG_IMAGE))
	);
</script>

<svelte:head>
	{#if getLocale() === 'ja'}
		<!-- Web fonts for Japanese only: the body face, and the serif of the footer motto. -->
		<link rel="preconnect" href="https://fonts.googleapis.com" />
		<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
		<link
			rel="stylesheet"
			href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700;900&family=Shippori+Mincho+B1:wght@600;700&display=swap"
		/>
	{/if}
	<link rel="icon" href={favicon} type="image/svg+xml" />
	<link rel="icon" href="/favicon.ico" sizes="32x32" />
	<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
	<meta name="description" content={description} />
	<link rel="canonical" href={href(getLocale())} />
	<meta property="og:site_name" content={SITE_NAME} />
	<meta property="og:type" content={post ? 'article' : 'website'} />
	<meta property="og:title" content={ogTitle} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={href(getLocale())} />
	<meta property="og:locale" content={ogLocales[getLocale()]} />
	{#each alternates.filter((l) => l !== getLocale()) as locale (locale)}
		<meta property="og:locale:alternate" content={ogLocales[locale]} />
	{/each}
	<meta property="og:image" content={ogImage} />
	{#if !post?.image}
		<meta property="og:image:width" content="1200" />
		<meta property="og:image:height" content="630" />
	{/if}
	<meta property="og:image:alt" content={ogTitle} />
	{#if post}
		<meta property="article:published_time" content={post.date} />
		{#if post.updated}
			<meta property="article:modified_time" content={post.updated} />
		{/if}
		{#each post.tags ?? [] as tag (tag)}
			<meta property="article:tag" content={tag} />
		{/each}
	{/if}
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:site" content={TWITTER_HANDLE} />
	<meta name="twitter:title" content={ogTitle} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={ogImage} />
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
		href={resolve(localizeHref('/rss.xml'))}
	/>
	{#if import.meta.env.PROD}
		<!-- Google Tag Manager and AdSense, production only. -->
		<!-- eslint-disable-next-line svelte/no-at-html-tags -- fixed Google snippet; only GTM_ID is interpolated -->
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
