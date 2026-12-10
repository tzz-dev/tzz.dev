<script lang="ts">
	import type { PageProps } from './$types';
	import { m } from '#lib/paraglide/messages.js';
	import { pageTitle } from '#lib/site.ts';
	import PostHeatmap from '#lib/components/PostHeatmap.svelte';
	import PostItem from '#lib/components/PostItem.svelte';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>{pageTitle(m.nav_blog())}</title>
</svelte:head>

<main class="site-content py-8">
	<h1 class="page-title !mt-0">{m.nav_blog()}</h1>

	<h2
		class="mt-10 text-sm font-semibold tracking-wide text-neutral-600 uppercase dark:text-neutral-400"
	>
		{m.home_activity()}
	</h2>
	<div class="mt-4">
		<PostHeatmap dates={data.written} />
	</div>

	<h2
		class="mt-12 text-sm font-semibold tracking-wide text-neutral-600 uppercase dark:text-neutral-400"
	>
		{m.blog_all_posts()}
	</h2>
	<ul class="mt-4 post-list">
		{#each data.posts as post (post.slug)}
			<li class="px-5 py-5">
				<PostItem {post} heading="h3" />
			</li>
		{:else}
			<li class="px-5 py-5 text-(--ink-2)">{m.posts_empty()}</li>
		{/each}
	</ul>
</main>
