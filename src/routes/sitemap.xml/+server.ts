import { localizeHref, locales, type Locale } from '#lib/paraglide/runtime.js';
import { getPosts } from '#lib/posts.ts';
import { SITE_URL } from '#lib/site.ts';
import { escapeXml } from '#lib/xml.ts';

export const prerender = true;

type Entry = {
	/** Unlocalized path, e.g. `/blog/hello`. */
	path: string;
	/** Locales this page exists in. */
	locales: Locale[];
	lastmod?: string;
};

function urlFor(path: string, locale: Locale) {
	return SITE_URL + localizeHref(path, { locale });
}

export function GET() {
	const entries: Entry[] = [
		{ path: '/', locales: [...locales] },
		{ path: '/blog', locales: [...locales] }
	];

	// A post exists only in the locales that have a file for it.
	const posts = new Map<string, Entry>();
	for (const locale of locales) {
		for (const post of getPosts(locale)) {
			const path = `/blog/${post.slug}`;
			const entry = posts.get(path) ?? { path, locales: [], lastmod: post.updated ?? post.date };
			entry.locales.push(locale);
			const last = post.updated ?? post.date;
			if (last > (entry.lastmod ?? '')) entry.lastmod = last;
			posts.set(path, entry);
		}
	}
	entries.push(...posts.values());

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
