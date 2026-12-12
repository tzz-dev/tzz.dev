<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';
	import { getLocale } from '#lib/paraglide/runtime.js';

	type Counts = { views: number; likes: number };

	let { slug }: { slug: string } = $props();

	// Undefined until the server has answered, and for good if it cannot (no database, offline):
	// the page then simply shows no counts.
	let counts = $state<Counts>();
	let liked = $state(false);
	let busy = $state(false);

	const number = $derived(new Intl.NumberFormat(getLocale()));

	// Storage can be unavailable (private mode, blocked); the counts still work without it.
	const read = (store: 'localStorage' | 'sessionStorage', key: string) => {
		try {
			return window[store].getItem(key) === '1';
		} catch {
			return false;
		}
	};
	const write = (store: 'localStorage' | 'sessionStorage', key: string, on: boolean) => {
		try {
			if (on) window[store].setItem(key, '1');
			else window[store].removeItem(key);
		} catch {
			// not remembered; harmless
		}
	};

	async function send(action: 'view' | 'like' | 'unlike'): Promise<Counts | undefined> {
		try {
			const response = await fetch('/api/stats', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ slug, action })
			});
			return response.ok ? ((await response.json()) as Counts) : undefined;
		} catch {
			return undefined;
		}
	}

	async function load(): Promise<Counts | undefined> {
		try {
			const response = await fetch(`/api/stats?slug=${encodeURIComponent(slug)}`);
			return response.ok ? ((await response.json()) as Counts) : undefined;
		} catch {
			return undefined;
		}
	}

	// A post counts once per visit to the site (a tab), and not while developing.
	$effect(() => {
		const current = slug;
		let stale = false;
		counts = undefined;
		liked = read('localStorage', `liked:${current}`);
		const first = !import.meta.env.DEV && !read('sessionStorage', `viewed:${current}`);
		if (first) write('sessionStorage', `viewed:${current}`, true);
		void (first ? send('view') : load()).then((result) => {
			if (!stale) counts = result;
		});
		return () => (stale = true);
	});

	async function toggle() {
		if (busy) return;
		busy = true;
		const result = await send(liked ? 'unlike' : 'like');
		if (result) {
			counts = result;
			liked = !liked;
			write('localStorage', `liked:${slug}`, liked);
		}
		busy = false;
	}
</script>

{#if counts}
	<span class="flex items-center gap-x-3">
		<span>· {m.post_views({ count: number.format(counts.views) })}</span>
		<button
			type="button"
			onclick={toggle}
			aria-pressed={liked}
			disabled={busy}
			class="inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-0.5 font-bold transition-colors disabled:cursor-wait {liked
				? 'border-(--accent) bg-(--accent-soft) text-(--accent-deep)'
				: 'border-(--line-strong) text-(--ink-2) hover:border-(--accent) hover:text-(--accent-deep)'}"
		>
			<svg
				width="14"
				height="14"
				viewBox="0 0 24 24"
				fill={liked ? 'currentColor' : 'none'}
				stroke="currentColor"
				stroke-width="2.2"
				stroke-linejoin="round"
				aria-hidden="true"
			>
				<path
					d="M12 20.5s-7.5-4.6-9-9.6C2 7.7 4 5 7 5c2 0 3.7 1.1 5 3 1.3-1.9 3-3 5-3 3 0 5 2.7 4 5.9-1.5 5-9 9.6-9 9.6z"
				/>
			</svg>
			<span>{liked ? m.post_liked() : m.post_like()}</span>
			<span class="tabular-nums">{number.format(counts.likes)}</span>
		</button>
	</span>
{/if}
