import { getLocale } from '#lib/paraglide/runtime.js';
import { getPosts } from '#lib/posts.ts';

export function load() {
	const locale = getLocale();
	const posts = getPosts(locale).map(({ component, ...meta }) => meta);

	return { posts };
}
