import { locales, type Locale } from '#lib/paraglide/runtime.js';
import { getPosts } from '#lib/posts.ts';
import { getTags } from '#lib/tags.ts';
import { urlFor } from '#lib/site.ts';
import { escapeXml } from '#lib/xml.ts';

export const prerender = true;

type Entry = {
	/** Unlocalized path, e.g. `/tool/hello`. */
	path: string;
	/** Locales this page exists in. */
	locales: Locale[];
	lastmod?: string;
};

export function GET() {
	const entries: Entry[] = [
		{ path: '/', locales: [...locales] },
		{ path: '/projects', locales: [...locales] },
		{ path: '/profile', locales: [...locales] },
		{ path: '/contact', locales: [...locales] },
		{ path: '/privacy', locales: [...locales] },
		{ path: '/blog', locales: [...locales] },
		{ path: '/tags', locales: [...locales] }
	];

	// A post exists only in the locales that have a file for it.
	const posts = new Map<string, Entry>();
	for (const locale of locales) {
		for (const post of getPosts(locale)) {
			const path = `/${post.slug}`;
			const entry = posts.get(path) ?? { path, locales: [], lastmod: post.updated ?? post.date };
			entry.locales.push(locale);
			const last = post.updated ?? post.date;
			if (last > (entry.lastmod ?? '')) entry.lastmod = last;
			posts.set(path, entry);
		}
	}
	entries.push(...posts.values());

	// Folder pages (/tool/hugo) and tag pages, again only in the locales that have posts for them.
	const lists = new Map<string, Entry>();
	const addList = (path: string, locale: Locale) => {
		const entry = lists.get(path) ?? { path, locales: [] };
		if (!entry.locales.includes(locale)) entry.locales.push(locale);
		lists.set(path, entry);
	};
	for (const locale of locales) {
		for (const post of getPosts(locale)) {
			const parts = post.slug.split('/').slice(0, -1);
			parts.forEach((_, i) => addList('/' + parts.slice(0, i + 1).join('/'), locale));
		}
		for (const tag of getTags(locale)) addList(`/tags/${tag.slug}`, locale);
	}
	entries.push(...lists.values());

	// One <url> per page and locale, each listing every language version as an alternate.
	const urls = entries.flatMap((entry) =>
		entry.locales.map((locale) => {
			const alternates = entry.locales
				.map(
					(alt) =>
						`\n\t\t<xhtml:link rel="alternate" hreflang="${alt}" href="${escapeXml(urlFor(entry.path, alt))}" />`
				)
				.join('');
			const lastmod = entry.lastmod
				? `\n\t\t<lastmod>${new Date(entry.lastmod).toISOString().slice(0, 10)}</lastmod>`
				: '';
			return `
	<url>
		<loc>${escapeXml(urlFor(entry.path, locale))}</loc>${lastmod}${alternates}
	</url>`;
		})
	);

	const xml = `<?xml version="1.0" encoding="UTF-8" ?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls.join('')}
</urlset>`;

	return new Response(xml, {
		headers: { 'Content-Type': 'application/xml; charset=utf-8' }
	});
}
