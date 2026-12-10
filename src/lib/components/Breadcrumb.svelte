<script lang="ts">
	import { resolve } from '$app/paths';
	import { m } from '#lib/paraglide/messages.js';
	import { localizeHref } from '#lib/paraglide/runtime.js';

	type Props = {
		/** Folders above the page, outermost first. */
		sections: { path: string; name: string }[];
		/** Show the last section as the current page instead of a link. */
		currentIsLast?: boolean;
	};

	let { sections, currentIsLast = false }: Props = $props();

	const link = 'underline-offset-2 hover:text-(--ink) hover:underline';
</script>

<nav aria-label="Breadcrumb" class="text-sm text-(--ink-2)">
	<ol class="flex flex-wrap items-center gap-x-2">
		<li>
			<a href={resolve(localizeHref('/blog'))} class={link}>{m.nav_blog()}</a>
		</li>
		{#each sections as section, i (section.path)}
			<li aria-hidden="true">/</li>
			<li>
				{#if currentIsLast && i === sections.length - 1}
					<span aria-current="page" class="text-(--ink)">{section.name}</span>
				{:else}
					<a href={resolve(localizeHref(`/${section.path}`))} class={link}>
						{section.name}
					</a>
				{/if}
			</li>
		{/each}
	</ol>
</nav>
