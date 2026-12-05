import type { PageLoad } from './$types';
import { getLocale } from '#lib/paraglide/runtime.js';
import { getPosts } from '#lib/posts.ts';

export const load: PageLoad = () => {
	const posts = getPosts(getLocale())
		.slice(0, 3)
		.map(({ component: _component, ...meta }) => meta);

	return { posts };
};
