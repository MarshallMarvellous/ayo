-- Ayo 0005: wishes go live the moment they are posted. No approval step.
-- The verified badge is still given only by an admin (verified/badge stay locked for ordinary users).
drop policy if exists "signed-in user creates own pending wish" on public.wishes;
create policy "signed-in user posts own wish" on public.wishes for insert to authenticated
  with check (owner = auth.uid() and status = 'live' and verified = false and badge is null
              and raised_kobo = 0 and gifters = 0
              and docs = '{"id":false,"phone":false,"quote":false}'::jsonb
              and (voice_path is null or voice_path like auth.uid()::text || '/%'));

-- "waiting" in the admin panel now means live wishes that have no verified badge yet
create or replace function public.admin_stats() returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'not allowed' using errcode = '42501'; end if;
  return jsonb_build_object(
    'waiting',  (select count(*) from wishes where status = 'live' and not verified),
    'verified', (select count(*) from wishes where verified),
    'gifted_kobo',   coalesce((select sum(amount_kobo) from gifts where status = 'paid'), 0),
    'platform_kobo', coalesce((select sum(to_platform_kobo) from gifts where status = 'paid'), 0),
    'withdrawals_waiting', (select count(*) from withdrawals where status = 'pending'));
end $$;
