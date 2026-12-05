import type { Component } from 'svelte';
import gitDates from 'virtual:post-dates';

type Meta = {
	title: string;
	date?: string;
	description?: string;
	tags?: string[];
	draft?: boolean;
};
const modules = import.meta.glob<{ default: Component; metadata: Meta }>(
	'/src/content/posts/*.md',
	{ eager: true }
);

const valid = (d?: string) => (d && !Number.isNaN(+new Date(d)) ? d : undefined);

export function getPosts(locale: string) {
	return Object.entries(modules)
		.flatMap(([path, module]) => {
			const m = path.match(/posts\/(.+)\.([^./]+)\.md$/);
			if (!m || m[2] !== locale) return [];
			const g = gitDates[path];
			// created: first commit → frontmatter date → file mtime
			const date =
				valid(g?.created) ?? valid(module.metadata.date) ?? g?.mtime ?? new Date(0).toISOString();
			const updated = valid(g?.updated);
			return [
				{
					slug: m[1],
					...module.metadata,
					date,
					updated: updated && updated.slice(0, 10) !== date.slice(0, 10) ? updated : undefined,
					component: module.default
				}
			];
		})
		.filter((post) => import.meta.env.DEV || !post.draft)
		.sort((a, b) => +new Date(b.date) - +new Date(a.date));
}
