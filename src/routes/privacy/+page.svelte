<script lang="ts">
	import type { PageProps } from './$types';
	import { introTitle } from '#lib/site.ts';

	let { data }: PageProps = $props();
	const c = $derived(data.content);
	const p = $derived(c.privacyPage);
	const lang = $derived(data.fallback ? 'ja' : undefined);
</script>

<svelte:head>
	<title>{introTitle(p.title, c.name)}</title>
</svelte:head>

<main id="main" {lang}>
	<div class="wrap">
		<span class="kicker">Privacy</span>
		<h1>{p.title}</h1>
		<p class="lead">{p.lead}</p>

		{#each p.sections as section, i (section.title)}
			<section class="block" aria-labelledby="pv-{i}">
				<h2 class="sec" id="pv-{i}" style="margin-top:0;">{section.title}</h2>
				{#each section.paragraphs as paragraph (paragraph)}
					<p>{paragraph}</p>
				{/each}
			</section>
		{/each}

		<p class="updated">{p.updated}</p>
	</div>
</main>
