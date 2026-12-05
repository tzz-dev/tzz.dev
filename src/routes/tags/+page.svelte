<script lang="ts">
	import type { Path } from '$app/types';
	import { resolve } from '$app/paths';
	import { m } from '#lib/paraglide/messages.js';
	import { localizeHref } from '#lib/paraglide/runtime.js';
	import { pageTitle } from '#lib/site.ts';

	let { data } = $props();
</script>

<svelte:head>
	<title>{pageTitle(m.tags_title())}</title>
</svelte:head>

<main class="site-container py-8">
	<h1 class="text-3xl font-bold tracking-tight sm:text-4xl">{m.tags_title()}</h1>

	<ul class="mt-8 flex flex-wrap gap-3">
		{#each data.tags as tag (tag.slug)}
			<li>
				<a
					href={resolve(localizeHref(`/tags/${encodeURIComponent(tag.slug)}`) as Path)}
					class="block rounded bg-neutral-100 px-3 py-1 no-underline hover:text-(--accent) dark:bg-neutral-800"
				>
					{tag.name}
					<span class="text-sm text-neutral-500">{tag.count}</span>
				</a>
			</li>
		{:else}
			<li class="text-neutral-500">{m.posts_empty()}</li>
		{/each}
	</ul>
</main>
