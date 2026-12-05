<script lang="ts">
	import type { Path } from '$app/types';
	import { resolve } from '$app/paths';
	import { m } from '#lib/paraglide/messages.js';
	import { getLocale, localizeHref } from '#lib/paraglide/runtime.js';

	let { data } = $props();

	const Post = $derived(data.post.component);
	const fmt = $derived(new Intl.DateTimeFormat(getLocale(), { dateStyle: 'long' }));
</script>

<svelte:head>
	<title>{data.post.title}</title>
	{#if data.post.description}
		<meta name="description" content={data.post.description} />
	{/if}
</svelte:head>

<main class="site-container py-8">
	<a
		href={resolve(localizeHref('/blog') as Path)}
		class="text-sm text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
	>
		← {m.nav_blog()}
	</a>

	<article class="mt-6">
		<header class="mb-8 border-b border-neutral-200 pb-6 dark:border-neutral-800">
			<h1 class="text-3xl font-bold tracking-tight sm:text-4xl">{data.post.title}</h1>
			<div class="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-neutral-500">
				<time datetime={data.post.date}>{fmt.format(new Date(data.post.date))}</time>
				{#if data.post.updated}
					<span>
						· {m.post_updated()}
						<time datetime={data.post.updated}>{fmt.format(new Date(data.post.updated))}</time>
					</span>
				{/if}
				{#if data.post.tags?.length}
					<ul class="flex gap-2">
						{#each data.post.tags as tag (tag)}
							<li class="rounded bg-neutral-100 px-2 py-0.5 dark:bg-neutral-800">{tag}</li>
						{/each}
					</ul>
				{/if}
			</div>
			{#if data.post.description}
				<p class="mt-4 text-lg text-neutral-600 dark:text-neutral-300">{data.post.description}</p>
			{/if}
		</header>

		<div
			class="prose max-w-3xl prose-neutral dark:prose-invert prose-code:bg-black/5 prose-code:px-1 prose-code:py-0.5 prose-code:before:content-none prose-code:after:content-none dark:prose-code:bg-white/10 prose-pre:prose-code:bg-transparent prose-pre:prose-code:p-0"
		>
			<Post />
		</div>
	</article>
</main>
