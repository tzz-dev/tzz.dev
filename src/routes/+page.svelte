<script lang="ts">
	import type { PageProps } from './$types';
	import { m } from '#lib/paraglide/messages.js';
	import { resolve } from '$app/paths';
	import { localizeHref } from '#lib/paraglide/runtime.js';
	import { SITE_NAME } from '#lib/site.ts';
	import PostHeatmap from '#lib/components/PostHeatmap.svelte';
	import PostItem from '#lib/components/PostItem.svelte';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>{SITE_NAME}</title>
</svelte:head>

<main class="site-content py-8">
	<h1 class="text-3xl font-bold tracking-tight sm:text-4xl">Tzz.Dev</h1>

	<h2
		class="mt-10 text-sm font-semibold tracking-wide text-neutral-600 uppercase dark:text-neutral-400"
	>
		{m.home_latest()}
	</h2>
	<ul class="mt-4 post-list">
		{#each data.posts as post (post.slug)}
			<li class="px-5 py-5">
				<PostItem {post} heading="h3" />
			</li>
		{:else}
			<li class="px-5 py-5 text-neutral-600 dark:text-neutral-400">{m.posts_empty()}</li>
		{/each}
	</ul>
	<p class="mt-4 text-sm">
		<a href={resolve(localizeHref('/blog'))} class="underline underline-offset-4">
			{m.home_more()} →
		</a>
	</p>

	<h2
		class="mt-12 text-sm font-semibold tracking-wide text-neutral-600 uppercase dark:text-neutral-400"
	>
		{m.home_activity()}
	</h2>
	<div class="mt-4">
		<PostHeatmap dates={data.written} />
	</div>
</main>
