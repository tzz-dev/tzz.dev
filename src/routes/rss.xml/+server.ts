import { getLocale, localizeHref } from '#lib/paraglide/runtime.js';
import { getPosts } from '#lib/posts.ts';
import { SITE_NAME, SITE_URL } from '#lib/site.ts';
import { escapeXml } from '#lib/xml.ts';

export const prerender = true;

// Served once per locale: /rss.xml, /zh/rss.xml and /en/rss.xml. The locale prefix is
// stripped by the `reroute` hook, so `getLocale()` tells us which feed was requested.
export function GET() {
	const locale = getLocale();
	const posts = getPosts(locale);

	const feedUrl = SITE_URL + localizeHref('/rss.xml', { locale });
	const blogUrl = SITE_URL + localizeHref('/blog', { locale });

	const items = posts
		.map((post) => {
			const url = SITE_URL + localizeHref(`/blog/${post.slug}`, { locale });
			return `
		<item>
			<title>${escapeXml(post.title)}</title>
			<link>${url}</link>
			<guid isPermaLink="true">${url}</guid>
			<pubDate>${new Date(post.date).toUTCString()}</pubDate>${
				post.description ? `\n\t\t\t<description>${escapeXml(post.description)}</description>` : ''
			}
		</item>`;
		})
		.join('');

	const xml = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
	<channel>
		<title>${escapeXml(SITE_NAME)}</title>
		<link>${blogUrl}</link>
		<description>${escapeXml(SITE_NAME)}</description>
		<language>${locale}</language>
		<atom:link href="${feedUrl}" rel="self" type="application/rss+xml" />${items}
	</channel>
</rss>`;

	return new Response(xml, {
		headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' }
	});
}
