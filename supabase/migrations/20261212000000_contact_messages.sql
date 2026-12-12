-- Messages sent through the contact form. Run this once in the Supabase SQL editor.
--
-- Each project of this database has a schema of its own; this site's is `tzz`. After running this,
-- add `tzz` under Project Settings -> Data API -> Exposed schemas, or the API cannot see it.
create schema if not exists tzz;

create table if not exists tzz.contact_messages (
	id uuid primary key default gen_random_uuid(),
	created_at timestamptz not null default now(),
	name text not null,
	company text,
	email text not null,
	topic text not null,
	message text not null,
	mail_sent boolean not null default false
);

-- Row level security on with no policy: the public (anon) key can read and write nothing.
-- Only the server, using the service role key, touches these tables.
alter table tzz.contact_messages enable row level security;

grant usage on schema tzz to service_role;
grant all on all tables in schema tzz to service_role;
alter default privileges in schema tzz grant all on tables to service_role;
