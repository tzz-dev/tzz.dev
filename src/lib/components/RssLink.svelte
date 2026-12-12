<script lang="ts">
	import { onDestroy } from 'svelte';
	import { resolve } from '$app/paths';
	import { m } from '#lib/paraglide/messages.js';
	import { localizeHref } from '#lib/paraglide/runtime.js';

	type Props = { label: string; class?: string };

	let { label, class: className }: Props = $props();

	// The link copies the feed address for a reader app; if copying is not possible it works as a
	// plain link and opens the feed. The feed is a file, not a page, hence the reload.
	const href = $derived(resolve(localizeHref('/rss.xml')));
	let copied = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;

	async function copy(event: MouseEvent) {
		event.preventDefault();
		try {
			await navigator.clipboard.writeText(new URL(href, location.origin).href);
			copied = true;
			clearTimeout(timer);
			timer = setTimeout(() => (copied = false), 2000);
		} catch {
			location.href = href;
		}
	}

	onDestroy(() => clearTimeout(timer));
</script>

<!-- Both texts share one grid cell, so the link is as wide as the longer one and does not jump. -->
<a {href} data-sveltekit-reload onclick={copy} class={['inline-grid', className]}>
	<span class="col-start-1 row-start-1" class:invisible={copied}>{label}</span>
	<span class="col-start-1 row-start-1" class:invisible={!copied} aria-hidden="true">
		{m.blog_rss_copied()}
	</span>
</a>
<span class="sr-only" role="status">{copied ? m.blog_rss_copied() : ''}</span>
