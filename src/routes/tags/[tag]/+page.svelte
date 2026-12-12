<script lang="ts">
	import type { PageProps } from './$types';
	import { resolve } from '$app/paths';
	import { m } from '#lib/paraglide/messages.js';
	import { localizeHref } from '#lib/paraglide/runtime.js';
	import { pageTitle } from '#lib/site.ts';
	import { useViews } from '#lib/views.svelte.ts';
	import PostRow from '#lib/components/PostRow.svelte';

	let { data }: PageProps = $props();
	const viewsOf = useViews();
</script>

<svelte:head>
	<title>{pageTitle(data.tag.name)}</title>
</svelte:head>

<main class="site-content py-8">
	<a
		href={resolve(localizeHref('/tags'))}
		class="text-sm text-(--ink-2) underline-offset-2 hover:text-(--ink) hover:underline"
	>
		← {m.tags_title()}
	</a>
	<h1 class="page-title !mt-0 mt-6">{data.tag.name}</h1>

	<ul class="mt-8 post-list">
		{#each data.posts as post (post.slug)}
			<li class="px-5 py-4"><PostRow {post} views={viewsOf(post.slug)} /></li>
		{/each}
	</ul>
</main>
