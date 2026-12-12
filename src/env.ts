import { defineEnvVars } from '@sveltejs/kit/env';

// Settings of the contact form's mail (Resend). They are read when the server starts and may be
// missing: without them the form answers "unavailable" (and only logs the message in development).
const optional = (value: string | undefined) => value || undefined;

export const variables = defineEnvVars({
	RESEND_API_KEY: { schema: optional, description: 'Resend API key used to send contact mail' },
	CONTACT_TO: { schema: optional, description: 'Address that receives contact messages' },
	SUPABASE_URL: { schema: optional, description: 'Supabase project URL' },
	SUPABASE_SERVICE_ROLE_KEY: {
		schema: optional,
		description: 'Supabase service role key (server only; bypasses row level security)'
	},
	CONTACT_FROM: {
		schema: optional,
		description:
			'Sender of contact mail, on a domain verified in Resend, e.g. "tzz.dev <contact@tzz.dev>"'
	}
});
