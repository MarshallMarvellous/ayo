-- Ayo 0004: wallet balance and withdrawal requests.
-- A person's balance = the wish share (raised_kobo) of every wish they own, minus withdrawals that are pending or paid.
-- People cannot write to the withdrawals table directly: they call request_withdrawal(), which checks everything.
-- An admin sends the money and then marks the request paid (or rejected, which gives the balance back).

create table public.withdrawals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete restrict,
  user_name text not null,
  amount_kobo bigint not null check (amount_kobo >= 100000),            -- minimum N1,000
  bank_name text not null check (char_length(bank_name) between 2 and 60),
  account_number text not null check (account_number ~ '^[0-9]{10}$'),
  account_name text not null check (char_length(account_name) between 2 and 60),
  status text not null default 'pending' check (status in ('pending','paid','rejected')),
  admin_note text check (admin_note is null or char_length(admin_note) <= 200),
  handled_by uuid,
  handled_at timestamptz,
  created_at timestamptz not null default now()
);
create index withdrawals_user_idx on public.withdrawals (user_id, created_at desc);
alter table public.withdrawals enable row level security;
create policy "owner or admin reads withdrawals" on public.withdrawals for select using (user_id = auth.uid() or public.is_admin());
-- no insert/update/delete policy: only the functions below write to this table.

create or replace function public.wallet_numbers(p_user uuid) returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object(
    'earned_kobo',    coalesce((select sum(raised_kobo) from wishes where owner = p_user), 0),
    'withdrawn_kobo', coalesce((select sum(amount_kobo) from withdrawals where user_id = p_user and status = 'paid'), 0),
    'pending_kobo',   coalesce((select sum(amount_kobo) from withdrawals where user_id = p_user and status = 'pending'), 0),
    'available_kobo', coalesce((select sum(raised_kobo) from wishes where owner = p_user), 0)
                      - coalesce((select sum(amount_kobo) from withdrawals where user_id = p_user and status in ('pending','paid')), 0));
$$;

create or replace function public.my_wallet() returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'sign in first' using errcode = '42501'; end if;
  return public.wallet_numbers(auth.uid());
end $$;

create or replace function public.request_withdrawal(p_amount_kobo bigint, p_bank_name text, p_account_number text, p_account_name text) returns uuid
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); nm text; bank text; holder text; acct text; w jsonb; new_id uuid;
begin
  if uid is null then raise exception 'sign in first' using errcode = '42501'; end if;
  perform pg_advisory_xact_lock(hashtext(uid::text));                 -- two taps at once cannot both pass the balance check
  bank   := btrim(regexp_replace(coalesce(p_bank_name, ''),   '<[^>]*>|[<>]', '', 'g'));
  holder := btrim(regexp_replace(coalesce(p_account_name, ''), '<[^>]*>|[<>]', '', 'g'));
  acct   := coalesce(p_account_number, '');
  if p_amount_kobo is null or p_amount_kobo < 100000 then raise exception 'The smallest withdrawal is N1,000.'; end if;
  if char_length(bank) < 2 or char_length(bank) > 60 then raise exception 'Enter the bank name.'; end if;
  if char_length(holder) < 2 or char_length(holder) > 60 then raise exception 'Enter the account name.'; end if;
  if acct !~ '^[0-9]{10}$' then raise exception 'The account number must be 10 digits.'; end if;
  if exists (select 1 from withdrawals where user_id = uid and status = 'pending') then
    raise exception 'You already have a withdrawal waiting. Wait until it is paid.';
  end if;
  w := public.wallet_numbers(uid);
  if p_amount_kobo > (w->>'available_kobo')::bigint then raise exception 'That is more than your available balance.'; end if;
  select coalesce(display_name, 'Member') into nm from profiles where id = uid;
  insert into withdrawals (user_id, user_name, amount_kobo, bank_name, account_number, account_name)
    values (uid, coalesce(nm, 'Member'), p_amount_kobo, bank, acct, holder) returning id into new_id;
  return new_id;
end $$;

create or replace function public.admin_set_withdrawal(p_id uuid, p_status text, p_note text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'not allowed' using errcode = '42501'; end if;
  if p_status not in ('paid','rejected') then raise exception 'bad status'; end if;
  update withdrawals set status = p_status, admin_note = nullif(left(coalesce(p_note, ''), 200), ''), handled_by = auth.uid(), handled_at = now()
    where id = p_id and status = 'pending';
  if not found then raise exception 'That request is not waiting any more.'; end if;
end $$;

-- admin totals: add money owed to people
create or replace function public.admin_stats() returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'not allowed' using errcode = '42501'; end if;
  return jsonb_build_object(
    'waiting',  (select count(*) from wishes where status = 'pending'),
    'verified', (select count(*) from wishes where verified),
    'gifted_kobo',   coalesce((select sum(amount_kobo) from gifts where status = 'paid'), 0),
    'platform_kobo', coalesce((select sum(to_platform_kobo) from gifts where status = 'paid'), 0),
    'withdrawals_waiting', (select count(*) from withdrawals where status = 'pending'));
end $$;

grant select on public.withdrawals to authenticated;
revoke all on function public.wallet_numbers(uuid) from public, anon, authenticated;
revoke all on function public.my_wallet(), public.request_withdrawal(bigint, text, text, text), public.admin_set_withdrawal(uuid, text, text) from public, anon;
grant execute on function public.my_wallet(), public.request_withdrawal(bigint, text, text, text), public.admin_set_withdrawal(uuid, text, text) to authenticated;
