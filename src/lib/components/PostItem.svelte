<script lang="ts">
	import type { Path } from '$app/types';
	import { resolve } from '$app/paths';
	import { getLocale, localizeHref } from '#lib/paraglide/runtime.js';

	type Props = {
		post: {
			slug: string;
			title: string;
			date: string;
			description?: string;
			tags?: string[];
		};
		/** Heading level of the title, so it fits the page's outline. */
		heading?: 'h2' | 'h3';
	};

	let { post, heading = 'h2' }: Props = $props();

	const fmt = $derived(new Intl.DateTimeFormat(getLocale(), { dateStyle: 'long' }));
</script>

<a href={resolve(localizeHref(`/blog/${post.slug}`) as Path)} class="group block no-underline">
	<svelte:element
		this={heading}
		class="text-xl font-semibold group-hover:text-(--accent) group-hover:underline"
	>
		{post.title}
	</svelte:element>
	<div class="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-neutral-500">
		<time datetime={post.date}>{fmt.format(new Date(post.date))}</time>
		{#if post.tags?.length}
			<ul class="flex gap-2">
				{#each post.tags as tag (tag)}
					<li class="rounded bg-neutral-100 px-2 py-0.5 dark:bg-neutral-800">{tag}</li>
				{/each}
			</ul>
		{/if}
	</div>
	{#if post.description}
		<p class="mt-2 text-neutral-600 dark:text-neutral-300">{post.description}</p>
	{/if}
</a>
