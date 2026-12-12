import { getPosts } from '#lib/posts.ts';

/**
 * Display names of the folders under src/content/posts, which are also URL segments
 * (/tool/hugo/...). A folder not listed shows its own name, capitalised.
 */
const proper = {
	laravel: 'Laravel',
	linux: 'Linux',
	hugo: 'Hugo',
	vuepress: 'VuePress',
	vscode: 'VS Code'
};

const names: Record<string, Record<string, string>> = {
	ja: { frontend: 'フロントエンド', backend: 'バックエンド', tool: 'ツール', ...proper },
	'zh-CN': { frontend: '前端', backend: '后端', tool: '工具', ...proper },
	en: { frontend: 'Frontend', backend: 'Backend', tool: 'Tools', ...proper }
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

export type SectionNode = { path: string; name: string; count: number; children: SectionNode[] };

/** The folders of a locale's posts as a tree; a folder's count includes everything below it. */
export function getSectionTree(locale: string): SectionNode[] {
	const roots: SectionNode[] = [];
	for (const { slug } of getPosts(locale)) {
		let level = roots;
		const parts = slug.split('/').slice(0, -1);
		parts.forEach((segment, i) => {
			const path = parts.slice(0, i + 1).join('/');
			let node = level.find((n) => n.path === path);
			if (!node) {
				node = { path, name: sectionName(locale, segment), count: 0, children: [] };
				level.push(node);
			}
			node.count++;
			level = node.children;
		});
	}
	const sort = (nodes: SectionNode[]) => {
		nodes.sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
		nodes.forEach((n) => sort(n.children));
	};
	sort(roots);
	return roots;
}
