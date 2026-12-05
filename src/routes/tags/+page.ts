import type { PageLoad } from './$types';
import { getLocale } from '#lib/paraglide/runtime.js';
import { getTags } from '#lib/tags.ts';

export const load: PageLoad = () => {
	return { tags: getTags(getLocale()) };
};
