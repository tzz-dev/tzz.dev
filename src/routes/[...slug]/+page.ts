import type { PageLoad } from './$types';
import { error } from '@sveltejs/kit';
import { getLocale, locales } from '#lib/paraglide/runtime.js';
import { getPosts } from '#lib/posts.ts';
import { getSection, sectionsOf } from '#lib/sections.ts';

export const load: PageLoad = ({ params }) => {
	const locale = getLocale();
	const post = getPosts(locale).find((p) => p.slug === params.slug);

	if (post) {
		// Languages this post exists in, so the language switcher can skip the others.
		const availableLocales = locales.filter((l) => getPosts(l).some((p) => p.slug === params.slug));
		return {
			kind: 'post' as const,
			post,
			sections: sectionsOf(locale, post.slug),
			availableLocales
		};
	}

	// A folder of posts, e.g. /tool/hugo: a list of what is in it.
	const section = getSection(locale, params.slug);
	if (section) {
		const posts = section.posts.map(({ component, ...meta }) => ({
			...meta,
			category: sectionsOf(locale, meta.slug).at(-1)
		}));
		const availableLocales = locales.filter((l) => getSection(l, params.slug));
		return {
			kind: 'section' as const,
			section: { ...section, posts },
			sections: sectionsOf(locale, params.slug + '/x'),
			availableLocales
		};
	}

	error(404, 'Not found');
};
