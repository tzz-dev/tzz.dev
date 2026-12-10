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
	<p class="kicker">{page.status}</p>
	<h1 class="page-title mt-2">
		{page.status === 404 ? m.error_title() : page.error?.message}
	</h1>
	{#if page.status === 404}
		<p class="mt-4 text-(--ink-2)">{m.error_description()}</p>
	{/if}
	<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
	<a href={localizeHref('/')} class="btn btn-ghost mt-8">
		{m.error_home()}
	</a>
</main>
