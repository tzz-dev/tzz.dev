import { error } from '@sveltejs/kit';
import { getLocale, locales } from '#lib/paraglide/runtime.js';
import { getPosts } from '#lib/posts.ts';

export function load({ params }) {
	const post = getPosts(getLocale()).find((p) => p.slug === params.slug);
	if (!post) error(404, 'Post not found');

	// Languages this post exists in, so the language switcher can skip the others.
	const availableLocales = locales.filter((locale) =>
		getPosts(locale).some((p) => p.slug === params.slug)
	);

	return { post, availableLocales };
}
