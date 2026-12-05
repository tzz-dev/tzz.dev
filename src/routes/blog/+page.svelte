<script lang="ts">
	import type { PageProps } from './$types';
	import { m } from '#lib/paraglide/messages.js';
	import { pageTitle } from '#lib/site.ts';
	import PostItem from '#lib/components/PostItem.svelte';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>{pageTitle(m.nav_blog())}</title>
</svelte:head>

<main class="site-container py-8">
	<h1 class="text-3xl leading-snug font-bold sm:text-4xl">{m.nav_blog()}</h1>

	<ul class="mt-8 divide-y divide-neutral-200 dark:divide-neutral-800">
		{#each data.posts as post (post.slug)}
			<li class="py-6 first:pt-0">
				<PostItem {post} />
			</li>
		{:else}
			<li class="py-6 text-neutral-500">{m.posts_empty()}</li>
		{/each}
	</ul>
</main>
