import { getPosts } from '#lib/posts.ts';

/** URL form of a tag, as the old Hugo site did: lower case, spaces become dashes. */
export const tagSlug = (tag: string) => tag.trim().toLowerCase().replace(/\s+/g, '-');

/** Tags of a locale's posts, most used first. */
export function getTags(locale: string) {
	const tags = new Map<string, { slug: string; name: string; count: number }>();
	for (const post of getPosts(locale)) {
		for (const name of post.tags ?? []) {
			const slug = tagSlug(name);
			const tag = tags.get(slug) ?? { slug, name, count: 0 };
			tag.count++;
			tags.set(slug, tag);
		}
	}
	return [...tags.values()].sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}
