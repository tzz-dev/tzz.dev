<script lang="ts">
	import type { PageProps } from './$types';
	import { resolve } from '$app/paths';
	import { m } from '#lib/paraglide/messages.js';
	import { localizeHref } from '#lib/paraglide/runtime.js';
	import { pageTitle } from '#lib/site.ts';
	import PostItem from '#lib/components/PostItem.svelte';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>{pageTitle(data.tag.name)}</title>
</svelte:head>

<main class="site-container py-8">
	<a
		href={resolve(localizeHref('/tags'))}
		class="text-sm text-(--ui-muted-foreground) underline-offset-2 hover:text-(--ui-foreground) hover:underline"
	>
		← {m.tags_title()}
	</a>
	<h1 class="mt-6 text-3xl leading-snug font-bold sm:text-4xl">{data.tag.name}</h1>

	<ul class="mt-8 divide-y divide-neutral-200 dark:divide-neutral-800">
		{#each data.posts as post (post.slug)}
			<li class="py-6 first:pt-0">
				<PostItem {post} />
			</li>
		{/each}
	</ul>
</main>
