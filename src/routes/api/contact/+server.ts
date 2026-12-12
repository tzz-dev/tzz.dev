import { json } from '@sveltejs/kit';
import { dev } from '$app/env';
import { CONTACT_FROM, CONTACT_TO, RESEND_API_KEY } from '$app/env/private';
import { contentFor } from '#lib/content.ts';
import { supabase } from '#lib/server/supabase.ts';
import type { RequestHandler } from './$types';

// The contact form posts here. Everything else on the site is prerendered; this is the one
// route that runs on the server (a Vercel function).
export const prerender = false;

const RESEND_URL = 'https://api.resend.com/emails';
const MAX = { name: 100, company: 200, email: 254, message: 5000 };
const topics = contentFor('ja').content.contactPage.topics;

const clean = (value: unknown, max: number) =>
	typeof value === 'string' ? value.trim().slice(0, max) : '';
// A header value (the subject) must stay on one line.
const oneLine = (value: string) => value.replace(/[\r\n]+/g, ' ');

export const POST: RequestHandler = async ({ request, url }) => {
	// Only the site's own pages may post here.
	if (request.headers.get('origin') !== url.origin) {
		return json({ error: 'forbidden' }, { status: 403 });
	}

	let parsed: unknown;
	try {
		parsed = await request.json();
	} catch {
		return json({ error: 'invalid' }, { status: 400 });
	}
	if (typeof parsed !== 'object' || parsed === null) {
		return json({ error: 'invalid' }, { status: 400 });
	}
	const body = parsed as Record<string, unknown>;

	// A hidden field that people never fill in; a bot that does gets a normal answer and nothing is sent.
	if (clean(body.website, 1)) return json({ ok: true });

	const name = clean(body.name, MAX.name);
	const company = clean(body.company, MAX.company);
	const email = clean(body.email, MAX.email);
	const message = clean(body.message, MAX.message);
	const topic = topics.find((t) => t.value === body.topic);

	if (
		!name ||
		!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
		!topic ||
		!message ||
		body.consent !== true
	) {
		return json({ error: 'invalid' }, { status: 400 });
	}

	const subject = oneLine(`[tzz.dev] ${topic.label} / ${name}`);
	const text = [
		`お名前: ${name}`,
		`会社名・所属: ${company || '-'}`,
		`メールアドレス: ${email}`,
		`相談テーマ: ${topic.label}`,
		'',
		message
	].join('\n');

	// Keep the message first, so it is not lost if the mail fails.
	let id: string | undefined;
	if (supabase) {
		const { data, error } = await supabase
			.from('contact_messages')
			.insert({ name, company: company || null, email, topic: topic.label, message })
			.select('id')
			.single<{ id: string }>();
		if (error) console.error('[contact] saving failed', error.message);
		else id = data.id;
	}

	if (!RESEND_API_KEY || !CONTACT_TO || !CONTACT_FROM) {
		if (dev) {
			// Without the settings, local development just prints what would have been sent.
			console.info(`[contact] ${subject}\n${text}`);
			return json({ ok: true });
		}
		console.error('[contact] RESEND_API_KEY, CONTACT_TO or CONTACT_FROM is not set');
		// Saved messages can still be read in the database, so the sender is not turned away.
		return id ? json({ ok: true }) : json({ error: 'unavailable' }, { status: 503 });
	}

	const response = await fetch(RESEND_URL, {
		method: 'POST',
		headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
		body: JSON.stringify({
			from: CONTACT_FROM,
			to: [CONTACT_TO],
			reply_to: email,
			subject,
			text
		})
	}).catch(() => null);

	if (!response?.ok) {
		console.error('[contact] sending failed', response?.status, await response?.text());
		return id ? json({ ok: true }) : json({ error: 'failed' }, { status: 502 });
	}
	if (id) await supabase?.from('contact_messages').update({ mail_sent: true }).eq('id', id);
	return json({ ok: true });
};
