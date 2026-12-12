import type { PageLoad } from './$types';
import { getLocale, locales } from '#lib/paraglide/runtime.js';
import { contentFor } from '#lib/content.ts';
import { getPosts } from '#lib/posts.ts';
import { getSectionTree, sectionsOf } from '#lib/sections.ts';
import { getTags } from '#lib/tags.ts';

export const load: PageLoad = () => {
	const locale = getLocale();
	const posts = getPosts(locale).map(({ component, ...meta }) => ({
		...meta,
		// The innermost folder, shown as the post's category.
		category: sectionsOf(locale, meta.slug).at(-1)
	}));

	// The day each post was written, counted once however many languages it exists in.
	const written = new Map<string, string>();
	for (const l of locales)
		for (const { slug, date } of getPosts(l))
			if (!written.has(slug)) written.set(slug, date.slice(0, 10));

	return {
		posts,
		written: [...written.values()],
		tree: getSectionTree(locale),
		tags: getTags(locale),
		...contentFor(locale)
	};
};
