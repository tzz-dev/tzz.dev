<script lang="ts">
	import { onDestroy } from 'svelte';
	import type { PageProps } from './$types';
	import { resolve } from '$app/paths';
	import { m } from '#lib/paraglide/messages.js';
	import { getLocale, localizeHref } from '#lib/paraglide/runtime.js';
	import { pageTitle } from '#lib/site.ts';
	import { tagSlug } from '#lib/tags.ts';
	import type { SectionNode } from '#lib/sections.ts';
	import avatar from '#lib/assets/avatar.png';
	import PostHeatmap from '#lib/components/PostHeatmap.svelte';
	import PostRow from '#lib/components/PostRow.svelte';

	let { data }: PageProps = $props();
	const c = $derived(data.content);

	const fmt = $derived(new Intl.DateTimeFormat(getLocale(), { dateStyle: 'long' }));
	const latest = $derived(data.posts[0]);

	// Posts by year, newest first. The latest post is shown as a card above its year's list.
	const years = $derived.by(() => {
		const rest = data.posts.slice(1);
		return [...new Set(rest.map((p) => p.date.slice(0, 4)))].map((year) => ({
			year,
			posts: rest.filter((p) => p.date.startsWith(year))
		}));
	});

	// The button copies the feed address for a reader app; if copying is not possible the link
	// works as a plain link and opens the feed.
	const rssHref = $derived(resolve(localizeHref('/rss.xml')));
	let rssCopied = $state(false);
	let rssTimer: ReturnType<typeof setTimeout> | undefined;

	async function copyRss(event: MouseEvent) {
		event.preventDefault();
		try {
			await navigator.clipboard.writeText(new URL(rssHref, location.origin).href);
			rssCopied = true;
			clearTimeout(rssTimer);
			rssTimer = setTimeout(() => (rssCopied = false), 2000);
		} catch {
			location.href = rssHref;
		}
	}

	onDestroy(() => clearTimeout(rssTimer));

	const heading = 'text-xs font-semibold tracking-wide text-(--ink-2) uppercase';
</script>

<svelte:head>
	<title>{pageTitle(m.nav_blog())}</title>
</svelte:head>

{#snippet node(n: SectionNode)}
	<li>
		<a
			href={resolve(localizeHref(`/${n.path}`))}
			class="flex items-center justify-between gap-3 py-1.5 text-(--ink-2) no-underline hover:text-(--accent-deep)"
		>
			<span>{n.name}</span>
			<span class="bg-(--bg-sunk) px-2 text-xs">{n.count}</span>
		</a>
		{#if n.children.length}
			<ul class="ml-2 border-l border-(--line) pl-3">
				{#each n.children as child (child.path)}
					{@render node(child)}
				{/each}
			</ul>
		{/if}
	</li>
{/snippet}

<main class="site-content py-8">
	<div class="flex flex-wrap items-end justify-between gap-4">
		<h1 class="page-title !mt-0">{m.nav_blog()}</h1>
		<a
			href={rssHref}
			data-sveltekit-reload
			onclick={copyRss}
			class="border border-(--line-strong) bg-(--bg-elev) px-4 py-2 text-sm font-bold no-underline hover:border-(--accent) hover:text-(--accent-deep)"
		>
			{rssCopied ? m.blog_rss_copied() : m.blog_rss()}
		</a>
		<span class="sr-only" role="status">{rssCopied ? m.blog_rss_copied() : ''}</span>
	</div>

	<div class="mt-8 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_280px]">
		<div>
			{#if latest}
				<section aria-label={m.blog_latest()}>
					<div
						class="panel relative p-6 before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-(--accent)"
					>
						<div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-(--ink-2)">
							{#if latest.category}
								<a
									href={resolve(localizeHref(`/${latest.category.path}`))}
									class="bg-(--ink) px-3 py-0.5 text-xs font-black text-(--bg) no-underline hover:bg-(--accent-deep) hover:text-(--accent-ink-on)"
								>
									{latest.category.name}
								</a>
							{/if}
							<span class="bg-(--accent) px-2 py-0.5 text-xs font-bold text-(--accent-ink-on)">
								{m.blog_latest()}
							</span>
							<time datetime={latest.date}>{fmt.format(new Date(latest.date))}</time>
						</div>
						<h2 class="mt-3 text-2xl font-bold">
							<a
								href={resolve(localizeHref(`/${latest.slug}`))}
								class="no-underline hover:text-(--accent-deep) hover:underline"
							>
								{latest.title}
							</a>
						</h2>
						{#if latest.description}
							<p class="mt-2 text-(--ink-2)">{latest.description}</p>
						{/if}
						{#if latest.tags?.length}
							<ul class="mt-4 flex flex-wrap gap-2 border-t border-(--line) pt-4">
								{#each latest.tags as tag (tag)}
									<li>
										<a
											href={resolve(localizeHref(`/tags/${encodeURIComponent(tagSlug(tag))}`))}
											class="tag"
										>
											{tag}
										</a>
									</li>
								{/each}
							</ul>
						{/if}
					</div>
				</section>
			{:else}
				<p class="mt-12 text-(--ink-2)">{m.posts_empty()}</p>
			{/if}

			{#each years as { year, posts } (year)}
				<section class="mt-12" aria-labelledby="year-{year}">
					<h2 id="year-{year}" class="flex items-baseline gap-3 text-2xl font-black">
						{m.blog_by_year({ year })}
						<span class="ml-auto text-sm font-normal text-(--ink-3)">
							{m.blog_count({ count: posts.length })}
						</span>
					</h2>
					<ul class="mt-4 post-list">
						{#each posts as post (post.slug)}
							<li class="px-5 py-4"><PostRow {post} /></li>
						{/each}
					</ul>
				</section>
			{/each}
		</div>

		<aside class="grid gap-5 lg:sticky lg:top-[calc(var(--header-h)+24px)]">
			<section class="panel p-5" aria-labelledby="side-author">
				<h2 id="side-author" class={heading}>{m.blog_author()}</h2>
				<div class="mt-3 flex items-center gap-3">
					<img
						src={avatar}
						alt=""
						width="48"
						height="48"
						class="size-12 rounded-full border border-(--line)"
					/>
					<div>
						<p class="font-black">{c.name}</p>
						<p class="text-xs text-(--ink-2)">{c.hero.role}</p>
					</div>
				</div>
				<a
					href={resolve(localizeHref('/profile'))}
					class="mt-3 inline-block text-sm font-bold text-(--accent-deep)"
				>
					{m.blog_profile_link()} →
				</a>
			</section>

			{#if data.tree.length}
				<section class="panel p-5" aria-labelledby="side-cats">
					<h2 id="side-cats" class={heading}>{m.blog_categories()}</h2>
					<ul class="mt-3 text-sm font-bold">
						{#each data.tree as n (n.path)}
							{@render node(n)}
						{/each}
					</ul>
				</section>
			{/if}

			{#if data.tags.length}
				<section class="panel p-5" aria-labelledby="side-tags">
					<h2 id="side-tags" class={heading}>{m.blog_tags()}</h2>
					<ul class="mt-3 flex flex-wrap gap-2">
						{#each data.tags as tag (tag.slug)}
							<li>
								<a
									href={resolve(localizeHref(`/tags/${encodeURIComponent(tag.slug)}`))}
									class="tag"
								>
									{tag.name}
									<span class="text-xs opacity-70">{tag.count}</span>
								</a>
							</li>
						{/each}
					</ul>
				</section>
			{/if}
		</aside>
	</div>

	<section class="mt-16" aria-labelledby="blog-heatmap">
		<h2 id="blog-heatmap" class={heading}>{m.home_activity()}</h2>
		<div class="mt-3">
			<PostHeatmap dates={data.written} />
		</div>
	</section>
</main>
