/**
 * The view count of every post, for a page that lists posts. Call it while the component is being
 * set up; it returns a function giving a post's views, or undefined (show nothing) until the server
 * has answered, and for good when it cannot. `enabled` lets a page that only sometimes lists posts
 * skip the request.
 */
export function useViews(enabled: () => boolean = () => true) {
	let views = $state<Record<string, number>>();

	$effect(() => {
		if (!enabled()) return;
		let stale = false;
		fetch('/api/stats')
			.then((response) => (response.ok ? response.json() : undefined))
			.then((result) => {
				if (!stale) views = result as Record<string, number> | undefined;
			})
			.catch(() => {});
		return () => (stale = true);
	});

	// A post nobody has opened has no entry: zero views.
	return (slug: string) => (views ? (views[slug] ?? 0) : undefined);
}
