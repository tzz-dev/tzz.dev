<script lang="ts">
	import type { Path } from '$app/types';
	import { resolve } from '$app/paths';
	import { getLocale, localizeHref } from '#lib/paraglide/runtime.js';
	import { tagSlug } from '#lib/tags.ts';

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

<!-- The title link stretches over the whole item (after:inset-0) so the item is one click target;
     the tag links sit above it (z-1, below the sticky header), as links cannot be nested. -->
<div class="group relative">
	<svelte:element this={heading} class="text-xl font-semibold group-hover:text-(--accent)">
		<a
			href={resolve(localizeHref(`/${post.slug}`) as Path)}
			class="no-underline group-hover:underline after:absolute after:inset-0"
		>
			{post.title}
		</a>
	</svelte:element>
	<div class="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-neutral-500">
		<time datetime={post.date}>{fmt.format(new Date(post.date))}</time>
		{#if post.tags?.length}
			<ul class="flex flex-wrap gap-2">
				{#each post.tags as tag (tag)}
					<li>
						<a
							href={resolve(localizeHref(`/tags/${encodeURIComponent(tagSlug(tag))}`) as Path)}
							class="relative z-1 block rounded bg-black/5 px-2 py-0.5 text-neutral-500 no-underline hover:text-(--accent) dark:bg-white/10"
						>
							{tag}
						</a>
					</li>
				{/each}
			</ul>
		{/if}
	</div>
	{#if post.description}
		<p class="mt-2 text-neutral-600 dark:text-neutral-300">{post.description}</p>
	{/if}
</div>
