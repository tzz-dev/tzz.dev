<script lang="ts">
	import type { PageProps } from './$types';
	import { resolve } from '$app/paths';
	import { m } from '#lib/paraglide/messages.js';
	import { getLocale, localizeHref } from '#lib/paraglide/runtime.js';
	import { pageTitle } from '#lib/site.ts';
	import { tagSlug } from '#lib/tags.ts';
	import Breadcrumb from '#lib/components/Breadcrumb.svelte';
	import PostItem from '#lib/components/PostItem.svelte';

	let { data }: PageProps = $props();

	const fmt = $derived(new Intl.DateTimeFormat(getLocale(), { dateStyle: 'long' }));
</script>

<svelte:head>
	<title>{pageTitle(data.kind === 'post' ? data.post.title : data.section.name)}</title>
</svelte:head>

<main class="site-container py-8">
	{#if data.kind === 'post'}
		{@const Post = data.post.component}
		<Breadcrumb sections={data.sections} />

		<article class="mt-6">
			<header class="mb-8 border-b border-neutral-200 pb-6 dark:border-neutral-800">
				<h1 class="text-3xl leading-snug font-bold sm:text-4xl">{data.post.title}</h1>
				<div class="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-neutral-500">
					<time datetime={data.post.date}>{fmt.format(new Date(data.post.date))}</time>
					{#if data.post.updated}
						<span>
							· {m.post_updated()}
							<time datetime={data.post.updated}>{fmt.format(new Date(data.post.updated))}</time>
						</span>
					{/if}
					<span>· {m.post_reading_time({ minutes: data.post.minutes })}</span>
				</div>
				{#if data.post.tags?.length}
					<ul class="mt-3 flex flex-wrap gap-2 text-sm">
						{#each data.post.tags as tag (tag)}
							<li>
								<a
									href={resolve(localizeHref(`/tags/${encodeURIComponent(tagSlug(tag))}`))}
									class="block rounded bg-black/5 px-2 py-0.5 text-neutral-600 no-underline hover:text-(--accent) dark:bg-white/10 dark:text-neutral-300"
								>
									{tag}
								</a>
							</li>
						{/each}
					</ul>
				{/if}
				{#if data.post.description}
					<p class="mt-4 text-lg text-neutral-600 dark:text-neutral-300">
						{data.post.description}
					</p>
				{/if}
			</header>

			<div
				class="prose max-w-3xl prose-neutral dark:prose-invert prose-h2:mt-12 prose-h2:border-t prose-h2:border-neutral-200 prose-h2:pt-6 dark:prose-h2:border-neutral-800 prose-blockquote:not-italic prose-em:font-semibold prose-em:not-italic prose-code:bg-black/5 prose-code:px-1 prose-code:py-0.5 prose-code:before:content-none prose-code:after:content-none dark:prose-code:bg-white/10 prose-pre:prose-code:bg-transparent prose-pre:prose-code:p-0"
			>
				<Post />
			</div>
		</article>
	{:else}
		<Breadcrumb sections={data.sections} currentIsLast />

		<h1 class="mt-6 text-3xl leading-snug font-bold sm:text-4xl">{data.section.name}</h1>
		<ul class="mt-8 divide-y divide-neutral-200 dark:divide-neutral-800">
			{#each data.section.posts as post (post.slug)}
				<li class="py-6 first:pt-0">
					<PostItem {post} />
				</li>
			{/each}
		</ul>
	{/if}
</main>
