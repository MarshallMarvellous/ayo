-- Ayo 0002: what the website needs on top of 0001. Safe to run once after 0001.

alter table public.wishes add column if not exists voice_seconds int check (voice_seconds is null or voice_seconds between 1 and 30);

-- public wish list now also carries the length of the voice note
drop view if exists public.wishes_public;
create view public.wishes_public as
  select id, person_name, place, wish, need, goal_kobo, pay_to, (voice_path is not null) as has_voice, voice_path, voice_seconds,
         verified, badge, raised_kobo, gifters, created_at, ends_at
  from public.wishes where status = 'live' and ends_at > now();

-- which gifts a wish has received (shown as little icons on the card)
create view public.wish_gift_counts as
  select g.wish_id, g.gift_type, sum(g.qty)::int as qty
  from public.gifts g join public.wishes w on w.id = g.wish_id
  where g.status = 'paid' and w.status = 'live'
  group by g.wish_id, g.gift_type;

-- a signed-in person's own paid gifts
create view public.my_gifts as
  select g.id, g.wish_id, g.gift_type, g.qty, g.amount_kobo, g.message, g.paid_at,
         split_part(w.person_name,' ',1) as to_first_name
  from public.gifts g join public.wishes w on w.id = g.wish_id
  where g.status = 'paid' and g.gifter = auth.uid()
  order by g.paid_at desc;

-- numbers for the admin panel (admins only)
create or replace function public.admin_stats() returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'not allowed' using errcode = '42501'; end if;
  return jsonb_build_object(
    'waiting',  (select count(*) from wishes where status = 'pending'),
    'verified', (select count(*) from wishes where verified),
    'gifted_kobo',   coalesce((select sum(amount_kobo) from gifts where status = 'paid'), 0),
    'platform_kobo', coalesce((select sum(to_platform_kobo) from gifts where status = 'paid'), 0));
end $$;

-- a voice note path must sit in the person's own folder
drop policy if exists "signed-in user creates own pending wish" on public.wishes;
create policy "signed-in user creates own pending wish" on public.wishes for insert to authenticated
  with check (owner = auth.uid() and status = 'pending' and verified = false and badge is null
              and raised_kobo = 0 and gifters = 0
              and docs = '{"id":false,"phone":false,"quote":false}'::jsonb
              and (voice_path is null or voice_path like auth.uid()::text || '/%'));

-- voice bucket: 2 MB and audio only
update storage.buckets set file_size_limit = 2097152,
  allowed_mime_types = array['audio/webm','audio/mp4','audio/mpeg','audio/ogg','audio/wav','audio/x-m4a','audio/aac']
  where id = 'voices';

grant select on public.wishes_public, public.wish_gift_counts to anon, authenticated;
grant select on public.my_gifts to authenticated;
revoke all on function public.admin_stats() from public, anon;
grant execute on function public.admin_stats() to authenticated;
