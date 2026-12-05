import { getLocale } from '#lib/paraglide/runtime.js';
import { getPosts } from '#lib/posts.ts';

export function load() {
	const posts = getPosts(getLocale())
		.slice(0, 3)
		.map(({ component: _component, ...meta }) => meta);

	return { posts };
}
