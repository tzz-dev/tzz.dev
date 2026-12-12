<script lang="ts">
	import type { PageProps } from './$types';
	import { resolve } from '$app/paths';
	import { m } from '#lib/paraglide/messages.js';
	import { getLocale, localizeHref } from '#lib/paraglide/runtime.js';
	import { pageTitle } from '#lib/site.ts';
	import { tagSlug } from '#lib/tags.ts';
	import Comments from '#lib/components/Comments.svelte';
	import PostStats from '#lib/components/PostStats.svelte';
	import Breadcrumb from '#lib/components/Breadcrumb.svelte';
	import { useViews } from '#lib/views.svelte.ts';
	import PostRow from '#lib/components/PostRow.svelte';

	let { data }: PageProps = $props();
	const viewsOf = useViews(() => data.kind === 'section');

	const fmt = $derived(new Intl.DateTimeFormat(getLocale(), { dateStyle: 'long' }));
</script>

<svelte:head>
	<title>{pageTitle(data.kind === 'post' ? data.post.title : data.section.name)}</title>
</svelte:head>

<main class="site-content py-8">
	{#if data.kind === 'post'}
		{@const Post = data.post.component}
		<Breadcrumb sections={data.sections} />

		<article class="mt-6">
			<header class="mb-8 border-b border-neutral-200 pb-6 dark:border-neutral-800">
				<h1 class="page-title !mt-0">{data.post.title}</h1>
				<div class="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-(--ink-2)">
					<time datetime={data.post.date}>{fmt.format(new Date(data.post.date))}</time>
					{#if data.post.updated}
						<span>
							· {m.post_updated()}
							<time datetime={data.post.updated}>{fmt.format(new Date(data.post.updated))}</time>
						</span>
					{/if}
					<span>· {m.post_reading_time({ minutes: data.post.minutes })}</span>
					<PostStats slug={data.post.slug} />
				</div>
				{#if data.post.tags?.length}
					<ul class="mt-3 flex flex-wrap gap-2 text-sm">
						{#each data.post.tags as tag (tag)}
							<li>
								<a
									href={resolve(localizeHref(`/tags/${encodeURIComponent(tagSlug(tag))}`))}
									class="tag block"
								>
									{tag}
								</a>
							</li>
						{/each}
					</ul>
				{/if}
				{#if data.post.description}
					<p class="mt-4 text-lg text-(--ink-2)">
						{data.post.description}
					</p>
				{/if}
			</header>

			<div
				class="prose max-w-none prose-h2:mt-12 prose-h2:border-t prose-h2:border-(--line) prose-h2:pt-6 prose-h2:font-black prose-blockquote:not-italic prose-em:font-semibold prose-em:not-italic prose-code:rounded-none prose-code:bg-(--bg-sunk) prose-code:px-1 prose-code:py-0.5 prose-code:before:content-none prose-code:after:content-none prose-pre:prose-code:bg-transparent prose-pre:prose-code:p-0"
			>
				<Post />
			</div>
		</article>

		<Comments slug={data.post.slug} />
	{:else}
		<Breadcrumb sections={data.sections} currentIsLast />

		<h1 class="page-title !mt-0 mt-6">{data.section.name}</h1>
		<ul class="mt-8 post-list">
			{#each data.section.posts as post (post.slug)}
				<li class="px-5 py-4"><PostRow {post} views={viewsOf(post.slug)} /></li>
			{/each}
		</ul>
	{/if}
</main>
