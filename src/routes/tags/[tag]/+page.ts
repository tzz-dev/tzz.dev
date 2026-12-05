import type { PageLoad } from './$types';
import { error } from '@sveltejs/kit';
import { getLocale, locales } from '#lib/paraglide/runtime.js';
import { getPosts } from '#lib/posts.ts';
import { getTags, tagSlug } from '#lib/tags.ts';

export const load: PageLoad = ({ params }) => {
	const locale = getLocale();
	const tag = getTags(locale).find((t) => t.slug === params.tag);
	if (!tag) error(404, 'Tag not found');

	const posts = getPosts(locale)
		.filter((p) => p.tags?.some((t) => tagSlug(t) === tag.slug))
		.map(({ component, ...meta }) => meta);
	const availableLocales = locales.filter((l) => getTags(l).some((t) => t.slug === tag.slug));
	return { tag, posts, availableLocales };
};
