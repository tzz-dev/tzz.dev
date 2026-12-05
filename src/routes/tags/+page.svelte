<script lang="ts">
	import type { PageProps } from './$types';
	import { resolve } from '$app/paths';
	import { m } from '#lib/paraglide/messages.js';
	import { localizeHref } from '#lib/paraglide/runtime.js';
	import { pageTitle } from '#lib/site.ts';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>{pageTitle(m.tags_title())}</title>
</svelte:head>

<main class="site-content py-8">
	<h1 class="text-3xl leading-snug font-bold sm:text-4xl">{m.tags_title()}</h1>

	<ul class="mt-8 flex flex-wrap gap-3">
		{#each data.tags as tag (tag.slug)}
			<li>
				<a
					href={resolve(localizeHref(`/tags/${encodeURIComponent(tag.slug)}`))}
					class="block rounded bg-black/5 px-3 py-1 no-underline hover:text-(--accent) dark:bg-white/10"
				>
					{tag.name}
					<span class="text-sm text-neutral-600 dark:text-neutral-400">{tag.count}</span>
				</a>
			</li>
		{:else}
			<li class="text-neutral-600 dark:text-neutral-400">{m.posts_empty()}</li>
		{/each}
	</ul>
</main>
