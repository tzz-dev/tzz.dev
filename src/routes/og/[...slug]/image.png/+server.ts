import { error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { getLocale } from '#lib/paraglide/runtime.js';
import { getPosts } from '#lib/posts.ts';
import { sectionName } from '#lib/sections.ts';
import { SITE_NAME } from '#lib/site.ts';

// A share card per post, drawn at build time: /og/<slug>/image.png (and /zh/og/..., /en/og/...).
// The files to build are listed in `prerender.entries` in vite.config.ts.
export const prerender = true;

export const GET: RequestHandler = async ({ params }) => {
	const locale = getLocale();
	const post = getPosts(locale).find((p) => p.slug === params.slug);
	if (!post) error(404, 'Post not found');

	const folders = post.slug
		.split('/')
		.slice(0, -1)
		.map((s) => sectionName(locale, s));
	const meta = [folders.join(' / '), post.date.slice(0, 10)].filter(Boolean).join('  ·  ');

	// Imported here so the card code is only loaded for the build that draws it.
	const { renderOg } = await import('#lib/server/og.ts');
	const png = await renderOg({ title: post.title, siteName: SITE_NAME, meta });

	return new Response(new Uint8Array(png), {
		headers: { 'content-type': 'image/png', 'cache-control': 'public, max-age=31536000, immutable' }
	});
};
