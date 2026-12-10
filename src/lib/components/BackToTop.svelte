<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';

	let scrolled = $state(false);
</script>

<svelte:window onscroll={() => (scrolled = window.scrollY > 100)} />

{#if scrolled}
	<button
		type="button"
		aria-label={m.back_to_top()}
		title={m.back_to_top()}
		onclick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
		class="fixed right-4 bottom-4 z-10 inline-flex size-10 items-center justify-center rounded-none border border-(--line-strong) bg-(--bg-elev) text-(--ink) transition-colors hover:border-(--ink) sm:right-6 sm:bottom-6"
	>
		<svg
			viewBox="0 0 24 24"
			width="16"
			height="16"
			fill="none"
			stroke="currentColor"
			stroke-width="2"
			stroke-linecap="round"
			stroke-linejoin="round"
			aria-hidden="true"
		>
			<path d="m5 12 7-7 7 7M12 19V5" />
		</svg>
	</button>
{/if}
