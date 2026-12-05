import type { PageLoad } from './$types';
import { getLocale } from '#lib/paraglide/runtime.js';
import { getPosts } from '#lib/posts.ts';

export const load: PageLoad = () => {
	const locale = getLocale();
	const posts = getPosts(locale).map(({ component, ...meta }) => meta);

	return { posts };
};
