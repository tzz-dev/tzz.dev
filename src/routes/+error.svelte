<script lang="ts">
	import { page } from '$app/state';
	import { m } from '#lib/paraglide/messages.js';
	import { localizeHref } from '#lib/paraglide/runtime.js';
	import { pageTitle } from '#lib/site.ts';
</script>

<svelte:head>
	<title>{pageTitle(page.status === 404 ? m.error_title() : String(page.status))}</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<main class="site-content py-16">
	<p class="text-sm font-semibold tracking-wide text-(--accent)">{page.status}</p>
	<h1 class="mt-2 text-3xl leading-snug font-bold sm:text-4xl">
		{page.status === 404 ? m.error_title() : page.error?.message}
	</h1>
	{#if page.status === 404}
		<p class="mt-4 text-neutral-600 dark:text-neutral-400">{m.error_description()}</p>
	{/if}
	<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
	<a href={localizeHref('/')} class="mt-8 inline-block underline hover:text-(--accent)">
		{m.error_home()}
	</a>
</main>
