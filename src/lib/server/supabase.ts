import { createClient } from '@supabase/supabase-js';
import { SUPABASE_SERVICE_ROLE_KEY, SUPABASE_URL } from '$app/env/private';

/**
 * The Supabase client of the server, using the service role key (it bypasses row level security,
 * so it must never reach the browser). Undefined when the database is not configured.
 */
export const supabase =
	SUPABASE_URL && SUPABASE_SERVICE_ROLE_KEY
		? createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
				// This site's tables live in the `tzz` schema (see supabase/migrations).
				db: { schema: 'tzz' },
				auth: { persistSession: false, autoRefreshToken: false }
			})
		: undefined;
