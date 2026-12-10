<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Button } from '@ui-sdk/svelte/button';

	type Props = {
		href: string;
		variant?: 'solid' | 'outline';
		external?: boolean;
		reload?: boolean;
		class?: string;
		children: Snippet;
	};
	let {
		href,
		variant = 'outline',
		external = false,
		reload = false,
		class: cls = '',
		children
	}: Props = $props();
</script>

<!-- ui-sdk Button rendered as a link; callers pass an already resolved href (or an external one). -->
<Button data-variant={variant === 'solid' ? 'solid' : undefined}>
	{#snippet render({ props })}
		<!-- eslint-disable svelte/no-navigation-without-resolve -- callers pass resolved or external hrefs -->
		<a
			{...props}
			{href}
			class="pill {cls}"
			target={external ? '_blank' : undefined}
			rel={external ? 'noopener' : undefined}
			data-sveltekit-reload={reload ? '' : undefined}
		>
			{@render children()}
		</a>
		<!-- eslint-enable svelte/no-navigation-without-resolve -->
	{/snippet}
</Button>
