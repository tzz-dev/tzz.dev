<script lang="ts">
	import { resolve } from '$app/paths';
	import { m } from '#lib/paraglide/messages.js';
	import { getLocale, localizeHref } from '#lib/paraglide/runtime.js';
	import { tagSlug } from '#lib/tags.ts';

	type Props = {
		post: {
			slug: string;
			title: string;
			date: string;
			description?: string;
			tags?: string[];
			category?: { path: string; name: string };
		};
		/** Undefined until known (or when the counts are not available): then nothing is shown. */
		views?: number;
	};

	let { post, views }: Props = $props();
</script>

<!-- The title link covers the whole row; category and tag links sit above it. -->
<div class="group relative grid gap-x-5 gap-y-1 sm:grid-cols-[6.5rem_minmax(0,1fr)]">
	<time
		datetime={post.date}
		class="pt-1 text-sm font-bold tracking-wide text-(--ink-2) tabular-nums"
	>
		{post.date.slice(0, 10).replaceAll('-', '.')}
	</time>
	<div>
		<h3 class="text-lg font-bold group-hover:text-(--accent-deep)">
			<a
				href={resolve(localizeHref(`/${post.slug}`))}
				class="no-underline group-hover:underline after:absolute after:inset-0"
			>
				{post.title}
			</a>
		</h3>
		{#if post.description}
			<p class="mt-1 text-sm text-(--ink-2)">{post.description}</p>
		{/if}
		<div class="mt-2 flex flex-wrap items-center gap-2">
			{#if post.category}
				<a
					href={resolve(localizeHref(`/${post.category.path}`))}
					class="relative z-1 bg-(--ink) px-3 py-0.5 text-xs font-black tracking-wide text-(--bg) no-underline hover:bg-(--accent-deep) hover:text-(--accent-ink-on)"
				>
					{post.category.name}
				</a>
			{/if}
			{#each post.tags ?? [] as tag (tag)}
				<a
					href={resolve(localizeHref(`/tags/${encodeURIComponent(tagSlug(tag))}`))}
					class="tag relative z-1"
				>
					{tag}
				</a>
			{/each}
			{#if views !== undefined}
				<span class="ml-auto text-xs text-(--ink-2) tabular-nums">
					{m.post_views({ count: new Intl.NumberFormat(getLocale()).format(views) })}
				</span>
			{/if}
		</div>
	</div>
</div>
