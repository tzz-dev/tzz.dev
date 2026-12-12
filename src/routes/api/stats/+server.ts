import { json } from '@sveltejs/kit';
import { locales } from '#lib/paraglide/runtime.js';
import { getPosts } from '#lib/posts.ts';
import { supabase } from '#lib/server/supabase.ts';
import type { RequestHandler } from './$types';

// View and like counts of a post. Like the contact form this runs on the server (a Vercel function);
// the rest of the site is prerendered.
export const prerender = false;

const slugs = new Set(locales.flatMap((l) => getPosts(l).map((p) => p.slug)));
// What a reader may do, as the change it makes to [views, likes].
const actions: Record<string, [number, number]> = { view: [1, 0], like: [0, 1], unlike: [0, -1] };

type Counts = { views: number; likes: number };

/** Counts are not private, but they must not be cached: a reader expects to see their own like. */
const reply = (body: unknown, status = 200) =>
	json(body, { status, headers: { 'Cache-Control': 'no-store' } });

export const GET: RequestHandler = async ({ url }) => {
	// Without a database there is nothing to show; the page then leaves the counts out.
	if (!supabase) return reply({ error: 'unavailable' }, 503);

	// No slug: the views of every post, for the lists. Posts nobody has opened have no entry.
	if (!url.searchParams.has('slug')) {
		const { data, error } = await supabase
			.from('post_stats')
			.select('slug, views')
			.returns<{ slug: string; views: number }[]>();
		if (error) {
			console.error('[stats] reading failed', error.message);
			return reply({ error: 'failed' }, 502);
		}
		return reply(Object.fromEntries(data.map((row) => [row.slug, row.views])));
	}

	const slug = url.searchParams.get('slug') ?? '';
	if (!slugs.has(slug)) return reply({ error: 'not found' }, 404);

	const { data, error } = await supabase
		.from('post_stats')
		.select('views, likes')
		.eq('slug', slug)
		.maybeSingle<Counts>();
	if (error) {
		console.error('[stats] reading failed', error.message);
		return reply({ error: 'failed' }, 502);
	}
	return reply(data ?? { views: 0, likes: 0 });
};

export const POST: RequestHandler = async ({ request, url }) => {
	// Only the site's own pages may post here.
	if (request.headers.get('origin') !== url.origin) {
		return reply({ error: 'forbidden' }, 403);
	}

	let body: unknown;
	try {
		body = await request.json();
	} catch {
		return reply({ error: 'invalid' }, 400);
	}
	const { slug, action } = (body ?? {}) as Record<string, unknown>;
	if (typeof slug !== 'string' || !slugs.has(slug) || typeof action !== 'string') {
		return reply({ error: 'invalid' }, 400);
	}
	const change = actions[action];
	if (!change) return reply({ error: 'invalid' }, 400);
	if (!supabase) return reply({ error: 'unavailable' }, 503);

	const { data, error } = await supabase
		.rpc('bump_post_stat', { p_slug: slug, p_views: change[0], p_likes: change[1] })
		.single<Counts>();
	if (error) {
		console.error('[stats] saving failed', error.message);
		return reply({ error: 'failed' }, 502);
	}
	return reply(data);
};
