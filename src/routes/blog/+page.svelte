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

<main class="site-content py-8">
	<h1 class="text-3xl leading-snug font-bold sm:text-4xl">{m.nav_blog()}</h1>

	<ul class="mt-8 post-list">
		{#each data.posts as post (post.slug)}
			<li class="px-5 py-5">
				<PostItem {post} />
			</li>
		{:else}
			<li class="px-5 py-5 text-neutral-600 dark:text-neutral-400">{m.posts_empty()}</li>
		{/each}
	</ul>
</main>
