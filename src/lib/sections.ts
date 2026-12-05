import { getPosts } from '#lib/posts.ts';

/**
 * Display names of the folders under src/content/posts, which are also URL segments
 * (/tool/hugo/...). A folder not listed shows its own name, capitalised.
 */
const names: Record<string, Record<string, string>> = {
	ja: { frontend: 'フロントエンド', backend: 'バックエンド', tool: 'ツール', laravel: 'Laravel' },
	'zh-CN': { frontend: '前端', backend: '后端', tool: '工具', laravel: 'Laravel' },
	en: { frontend: 'Frontend', backend: 'Backend', tool: 'Tools', laravel: 'Laravel' }
};

export function sectionName(locale: string, segment: string) {
	return names[locale]?.[segment] ?? segment.charAt(0).toUpperCase() + segment.slice(1);
}

/** Folders above a post slug: `backend/laravel/a18n` -> backend, backend/laravel. */
export function sectionsOf(locale: string, slug: string) {
	const parts = slug.split('/').slice(0, -1);
	return parts.map((segment, i) => ({
		path: parts.slice(0, i + 1).join('/'),
		name: sectionName(locale, segment)
	}));
}

/** The posts under a folder, or undefined when no post lives there. */
export function getSection(locale: string, path: string) {
	const posts = getPosts(locale).filter((p) => p.slug.startsWith(path + '/'));
	if (!posts.length) return undefined;
	return { path, name: sectionName(locale, path.split('/').pop()!), posts };
}
