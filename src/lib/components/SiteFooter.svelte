<script lang="ts">
	import { resolve } from '$app/paths';
	import { localizeHref } from '#lib/paraglide/runtime.js';
	import { SITE_NAME } from '#lib/site.ts';
	import ThemeToggle from '#lib/components/ThemeToggle.svelte';

	const year = new Date().getFullYear();
</script>

<footer>
	<!-- The line spans the page like the one under the header; the content sits in the centred column. -->
	<div class="site-container" aria-hidden="true">
		<div class="h-px bg-[color-mix(in_oklab,var(--ui-foreground)_30%,var(--canvas))]"></div>
	</div>
	<div
		class="site-content flex items-center justify-between gap-4 py-4 text-[13px] text-(--ui-muted-foreground)"
	>
		<p>© {year} {SITE_NAME}</p>
		<div class="flex items-center gap-4">
			<!-- The feed is a file, not a page: reload so the client router doesn't look for a route and show a 404. -->
			<a
				href={resolve(localizeHref('/rss.xml'))}
				data-sveltekit-reload
				class="transition-colors hover:text-(--ui-foreground)"
			>
				RSS
			</a>
			<ThemeToggle />
		</div>
	</div>
</footer>
