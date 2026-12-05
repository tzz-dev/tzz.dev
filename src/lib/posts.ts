import type { Component } from 'svelte';
import gitDates from 'virtual:post-dates';

type Meta = {
	title: string;
	date?: string | Date;
	updated?: string | Date;
	description?: string;
	/** Share-card image: a path under /static or an absolute URL. Defaults to the site card. */
	image?: string;
	tags?: string[];
	draft?: boolean;
};
const modules = import.meta.glob<{ default: Component; metadata: Meta }>(
	'/src/content/posts/**/*.md',
	{ eager: true }
);

// YAML may parse a timestamp into a Date; normalise to an ISO string and drop invalid values.
const valid = (d?: string | Date) => {
	if (!d) return undefined;
	const t = +new Date(d);
	return Number.isNaN(t) ? undefined : typeof d === 'string' ? d : new Date(t).toISOString();
};

export function getPosts(locale: string) {
	return Object.entries(modules)
		.flatMap(([path, module]) => {
			const m = path.match(/posts\/(.+)\.([^./]+)\.md$/);
			if (!m || m[2] !== locale) return [];
			const g = gitDates[path];
			const fm = module.metadata;
			// An explicit frontmatter date (e.g. a post moved from another site) wins over git;
			// otherwise created = first commit, then file mtime. A post with its own date only
			// shows an update when frontmatter says so, since its git history starts at the move.
			const own = valid(fm.date);
			const date = own ?? valid(g?.created) ?? g?.mtime ?? new Date(0).toISOString();
			const updated = own ? valid(fm.updated) : valid(g?.updated);
			return [
				{
					slug: m[1],
					...fm,
					date,
					minutes: g?.minutes ?? 1,
					updated: updated && updated.slice(0, 10) !== date.slice(0, 10) ? updated : undefined,
					component: module.default
				}
			];
		})
		.filter((post) => import.meta.env.DEV || !post.draft)
		.sort((a, b) => +new Date(b.date) - +new Date(a.date));
}
