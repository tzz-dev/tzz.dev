<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';
	import { getLocale } from '#lib/paraglide/runtime.js';
	import { GISCUS, SITE_URL } from '#lib/site.ts';

	// `slug` is the post's path, shared by its languages, so one conversation serves all of them.
	let { slug }: { slug: string } = $props();

	let box: HTMLElement | undefined = $state();
	const enabled = Boolean(GISCUS.categoryId);

	// The giscus theme for the page's colour scheme (the reader's choice on <html>, else the
	// system's): our own stylesheets in static/. giscus only loads a theme from a public https
	// address, so while developing it uses its built-in ones.
	const theme = () => {
		const chosen = document.documentElement.dataset.colorScheme;
		const dark =
			chosen === 'dark' ||
			(chosen !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches);
		const name = dark ? 'dark' : 'light';
		return import.meta.env.PROD ? `${SITE_URL}/giscus-${name}.css` : name;
	};

	// (Re)loads giscus when the post or the language changes.
	$effect(() => {
		if (!enabled || !box) return;
		const target = box;
		const script = document.createElement('script');
		script.src = 'https://giscus.app/client.js';
		script.async = true;
		script.crossOrigin = 'anonymous';
		Object.entries({
			repo: GISCUS.repo,
			repoId: GISCUS.repoId,
			category: GISCUS.category,
			categoryId: GISCUS.categoryId,
			mapping: 'specific',
			term: slug,
			strict: '0',
			// giscus' own reactions on the post, next to our like button (PostStats).
			reactionsEnabled: '1',
			emitMetadata: '0',
			inputPosition: 'top',
			theme: theme(),
			lang: getLocale(),
			loading: 'lazy'
		}).forEach(([key, value]) => (script.dataset[key] = value));
		target.replaceChildren(script);
		return () => target.replaceChildren();
	});

	// Follow the theme toggle and the system setting while the page is open.
	$effect(() => {
		if (!enabled) return;
		const update = () => {
			const frame = box?.querySelector<HTMLIFrameElement>('iframe.giscus-frame');
			frame?.contentWindow?.postMessage(
				{ giscus: { setConfig: { theme: theme() } } },
				'https://giscus.app'
			);
		};
		const media = matchMedia('(prefers-color-scheme: dark)');
		const observer = new MutationObserver(update);
		observer.observe(document.documentElement, {
			attributes: true,
			attributeFilter: ['data-color-scheme']
		});
		media.addEventListener('change', update);
		return () => {
			observer.disconnect();
			media.removeEventListener('change', update);
		};
	});
</script>

{#if enabled}
	<section class="mt-16 border-t border-(--line) pt-8" aria-labelledby="comments-title">
		<h2 id="comments-title" class="mb-6 text-2xl font-black">{m.post_comments()}</h2>
		<div bind:this={box}></div>
	</section>
{/if}
