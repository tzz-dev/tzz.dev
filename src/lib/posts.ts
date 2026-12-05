import type { Component } from 'svelte';
type Meta = { title: string; date: string; description?: string; tags?: string[]; draft?: boolean };
const modules = import.meta.glob<{ default: Component; metadata: Meta }>(
	'/src/content/posts/*.md',
	{ eager: true }
);

export function getPosts(locale: string) {
	return Object.entries(modules)
		.flatMap(([path, module]) => {
			const m = path.match(/posts\/(.+)\.([^./]+)\.md$/);
			return m && m[2] === locale
				? [{ slug: m[1], ...module.metadata, component: module.default }]
				: [];
		})
		.filter((post) => import.meta.env.DEV || !post.draft)
		.sort((a, b) => +new Date(b.date) - +new Date(a.date));
}
