import type { PageLoad } from './$types';
import { getLocale, locales } from '#lib/paraglide/runtime.js';
import { getPosts } from '#lib/posts.ts';

export const load: PageLoad = () => {
	const posts = getPosts(getLocale())
		.slice(0, 3)
		.map(({ component: _component, ...meta }) => meta);

	// The day each post was written, counted once however many languages it exists in.
	const written = new Map<string, string>();
	for (const locale of locales)
		for (const { slug, date } of getPosts(locale))
			if (!written.has(slug)) written.set(slug, date.slice(0, 10));

	return { posts, written: [...written.values()] };
};
