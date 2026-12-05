<script lang="ts">
	import { onMount } from 'svelte';
	import { m } from '#lib/paraglide/messages.js';
	import { Toggle, ToggleGroup, ToggleIcon } from '@ui-sdk/svelte/toggle';

	type Scheme = 'system' | 'light' | 'dark';
	const KEY = 'color-scheme';

	let scheme = $state<Scheme>('system');

	const options = $derived([
		{ value: 'system', label: m.theme_system() },
		{ value: 'light', label: m.theme_light() },
		{ value: 'dark', label: m.theme_dark() }
	] as const);

	onMount(() => {
		// The inline script in app.html has already put a stored choice on <html>.
		const stored = document.documentElement.dataset.colorScheme;
		if (stored === 'light' || stored === 'dark') scheme = stored;
	});

	function choose(next: Scheme) {
		scheme = next;
		if (next === 'system') delete document.documentElement.dataset.colorScheme;
		else document.documentElement.dataset.colorScheme = next;
		try {
			if (next === 'system') localStorage.removeItem(KEY);
			else localStorage.setItem(KEY, next);
		} catch {
			// Storage can be blocked; the choice then lasts until the page is closed.
		}
	}
</script>

<ToggleGroup
	class="theme-toggle"
	aria-label={m.theme_label()}
	value={[scheme]}
	deselectable={false}
	onValueChange={(value) => {
		const next = options.find((o) => o.value === value[0]);
		if (next) choose(next.value);
	}}
>
	{#each options as option (option.value)}
		<Toggle value={option.value} aria-label={option.label} title={option.label}>
			<ToggleIcon>
				<svg
					viewBox="0 0 24 24"
					width="16"
					height="16"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
				>
					{#if option.value === 'light'}
						<circle cx="12" cy="12" r="4" />
						<path
							d="M12 2v2M12 20v2m-7.07-17.07 1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"
						/>
					{:else if option.value === 'dark'}
						<path
							d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"
						/>
					{:else}
						<rect width="20" height="14" x="2" y="3" rx="2" />
						<path d="M8 21h8M12 17v4" />
					{/if}
				</svg>
			</ToggleIcon>
		</Toggle>
	{/each}
</ToggleGroup>
