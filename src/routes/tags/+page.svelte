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
	<h1 class="page-title !mt-0">{m.tags_title()}</h1>

	<ul class="mt-8 flex flex-wrap gap-3">
		{#each data.tags as tag (tag.slug)}
			<li>
				<a
					href={resolve(localizeHref(`/tags/${encodeURIComponent(tag.slug)}`))}
					class="tag !px-3 !py-1 !text-base"
				>
					{tag.name}
					<span class="text-sm text-(--ink-2)">{tag.count}</span>
				</a>
			</li>
		{:else}
			<li class="text-(--ink-2)">{m.posts_empty()}</li>
		{/each}
	</ul>
</main>
