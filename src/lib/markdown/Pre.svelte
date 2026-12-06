<script lang="ts">
	import { onDestroy, type Snippet } from 'svelte';
	import { m } from '#lib/paraglide/messages.js';

	// The code block of @mdsvex/plugin-code-blocks (same markup and class names, so its stylesheet and
	// ours apply), with the copy button's texts translated.
	type Props = {
		children?: Snippet;
		code?: string;
		lang?: string;
		title?: string;
		caption?: string;
		nocopy?: boolean | string;
	};

	let { children, code, lang, title, caption, nocopy }: Props = $props();

	let status = $state<'' | 'copied' | 'failed'>('');
	let timer: ReturnType<typeof setTimeout> | undefined;

	async function copy() {
		clearTimeout(timer);
		try {
			await navigator.clipboard.writeText(code ?? '');
			status = 'copied';
		} catch {
			// no clipboard outside a secure context, or the reader refused it
			status = 'failed';
		}
		timer = setTimeout(() => (status = ''), 2000);
	}

	onDestroy(() => clearTimeout(timer));
</script>

<div class="code-block" data-language={lang || undefined}>
	{#if title}<div class="code-block-title">{title}</div>{/if}
	<!-- the button goes first so spacing rules for what follows a pre never move it -->
	<div class="code-block-body">
		{#if !nocopy && code !== undefined}
			<div class="code-block-actions">
				<!-- a live region is only read when it changes, so it is there from the start -->
				<span class="code-block-status" role="status">
					{status === 'copied' ? m.code_copied() : status === 'failed' ? m.code_copy_failed() : ''}
				</span>
				<button
					type="button"
					class="code-block-copy"
					aria-label={title ? `${m.code_copy()}: ${title}` : m.code_copy()}
					title={m.code_copy()}
					onclick={copy}
				>
					{m.code_copy()}
				</button>
			</div>
		{/if}
		{@render children?.()}
	</div>
	{#if caption}<div class="code-block-caption">{caption}</div>{/if}
</div>
