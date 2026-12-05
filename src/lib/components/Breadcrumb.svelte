<script lang="ts">
	import type { Path } from '$app/types';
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

	const link = 'underline-offset-2 hover:text-(--ui-foreground) hover:underline';
</script>

<nav aria-label="Breadcrumb" class="text-sm text-(--ui-muted-foreground)">
	<ol class="flex flex-wrap items-center gap-x-2">
		<li>
			<a href={resolve(localizeHref('/blog') as Path)} class={link}>{m.nav_blog()}</a>
		</li>
		{#each sections as section, i (section.path)}
			<li aria-hidden="true">/</li>
			<li>
				{#if currentIsLast && i === sections.length - 1}
					<span aria-current="page" class="text-(--ui-foreground)">{section.name}</span>
				{:else}
					<a href={resolve(localizeHref(`/${section.path}`) as Path)} class={link}>
						{section.name}
					</a>
				{/if}
			</li>
		{/each}
	</ol>
</nav>
