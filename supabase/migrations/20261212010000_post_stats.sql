-- View and like counts of the posts. Run this once in the Supabase SQL editor (after the first
-- migration, which creates the `tzz` schema and exposes it).
create table if not exists tzz.post_stats (
	slug text primary key,
	views bigint not null default 0,
	likes bigint not null default 0
);

alter table tzz.post_stats enable row level security;
grant all on tzz.post_stats to service_role;

-- Adds to a post's counters in one step (so two readers at once cannot overwrite each other),
-- creating the row on the first visit. A like count never goes below zero.
create or replace function tzz.bump_post_stat(p_slug text, p_views int, p_likes int)
returns table (views bigint, likes bigint)
language sql
as $$
	insert into tzz.post_stats as s (slug, views, likes)
	values (p_slug, greatest(p_views, 0), greatest(p_likes, 0))
	on conflict (slug) do update
		set views = s.views + p_views, likes = greatest(s.likes + p_likes, 0)
	returning s.views, s.likes;
$$;

revoke execute on function tzz.bump_post_stat(text, int, int) from public, anon, authenticated;
grant execute on function tzz.bump_post_stat(text, int, int) to service_role;
