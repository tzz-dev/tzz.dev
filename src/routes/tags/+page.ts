import { getLocale } from '#lib/paraglide/runtime.js';
import { getTags } from '#lib/tags.ts';

export function load() {
	return { tags: getTags(getLocale()) };
}
