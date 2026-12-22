-- Ayo database: tables, security rules (row level security), admin actions and gift totals.
-- Run once in Supabase > SQL Editor. Money is stored in kobo (₦1 = 100 kobo) as whole numbers.
-- Principle: the browser can only READ safe data and CREATE its own pending wish.
-- Everything that moves money or grants trust (gifts, totals, badges) happens on the server.

create extension if not exists pgcrypto;

-- ---------- gift catalogue: the server decides prices ----------
create table public.gift_types (
  id          text primary key,
  name        text not null,
  price_kobo  bigint not null check (price_kobo > 0),
  sort        int not null default 0,
  active      boolean not null default true
);
insert into public.gift_types (id, name, price_kobo, sort) values
  ('peanut','Peanut',5000,1),('hat','Santa hat',30000,2),('bells','Jingle bells',100000,3),
  ('box','Gift box',250000,4),('tree','Christmas tree',500000,5),('phone','iPhone',1500000,6),('star','Golden star',5000000,7);

-- ---------- people ----------
create table public.profiles (
  id           uuid primary key references auth.users(id) on delete cascade,
  display_name text not null check (char_length(display_name) between 2 and 40),
  created_at   timestamptz not null default now()
);

-- admins are added by hand in the SQL editor only (see SETUP.md). The app can never write here.
create table public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  added_at timestamptz not null default now()
);

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

-- create a profile automatically when someone signs up
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
declare nm text;
begin
  nm := left(btrim(regexp_replace(regexp_replace(coalesce(new.raw_user_meta_data->>'name',''), '<[^>]*>', '', 'g'), '[^[:alpha:] .''-]', '', 'g')), 40);
  if char_length(nm) < 2 then nm := 'Friend'; end if;
  insert into public.profiles (id, display_name) values (new.id, nm);
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------- wishes ----------
create table public.wishes (
  id           uuid primary key default gen_random_uuid(),
  owner        uuid not null references auth.users(id) on delete cascade,
  person_name  text not null check (char_length(person_name) between 2 and 40),
  place        text not null default '' check (char_length(place) <= 60),
  wish         text not null check (char_length(wish) between 3 and 200),
  need         text not null check (char_length(need) between 2 and 60),
  goal_kobo    bigint not null check (goal_kobo between 100000 and 500000000),   -- ₦1,000 to ₦5,000,000
  pay_to       text not null check (char_length(pay_to) between 2 and 60),
  voice_path   text,                                                            -- null = text-only wish
  status       text not null default 'pending' check (status in ('pending','live','closed')),
  verified     boolean not null default false,
  badge        text check (badge in ('Verified person','Verified student','Verified business')),
  docs         jsonb not null default '{"id":false,"phone":false,"quote":false}',
  raised_kobo  bigint not null default 0,
  gifters      int not null default 0,
  created_at   timestamptz not null default now(),
  ends_at      timestamptz not null default (now() + interval '14 days'),
  check (verified = (badge is not null))
);
create index on public.wishes (status, created_at desc);

-- ---------- gifts (written only by the payment server) ----------
create table public.gifts (
  id               uuid primary key default gen_random_uuid(),
  wish_id          uuid not null references public.wishes(id) on delete restrict,
  gifter           uuid references auth.users(id) on delete set null,   -- null for guests
  gifter_name      text not null check (char_length(gifter_name) between 1 and 40),
  anonymous        boolean not null default false,
  gift_type        text not null references public.gift_types(id),
  qty              int not null check (qty between 1 and 10),
  amount_kobo      bigint not null check (amount_kobo > 0),
  to_wish_kobo     bigint not null check (to_wish_kobo >= 0),
  to_platform_kobo bigint not null check (to_platform_kobo >= 0),
  message          text check (char_length(message) <= 60),
  paystack_ref     text not null unique,
  status           text not null default 'pending' check (status in ('pending','paid','failed')),
  created_at       timestamptz not null default now(),
  paid_at          timestamptz,
  check (to_wish_kobo + to_platform_kobo = amount_kobo)
);
create index on public.gifts (wish_id);
create index on public.gifts (gifter);

-- add to a wish's totals exactly once, when a gift becomes paid
create or replace function public.apply_paid_gift() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.status = 'paid' and old.status <> 'paid' then
    update public.wishes set raised_kobo = raised_kobo + new.to_wish_kobo, gifters = gifters + 1 where id = new.wish_id;
    new.paid_at := now();
  end if;
  return new;
end $$;
create trigger gifts_paid before update on public.gifts for each row execute function public.apply_paid_gift();

-- ---------- audit log of admin actions ----------
create table public.admin_actions (
  id bigint generated always as identity primary key,
  admin_id uuid not null,
  wish_id uuid not null,
  action text not null,
  detail jsonb,
  at timestamptz not null default now()
);

-- ---------- security rules ----------
alter table public.gift_types    enable row level security;
alter table public.profiles      enable row level security;
alter table public.admins        enable row level security;
alter table public.wishes        enable row level security;
alter table public.gifts         enable row level security;
alter table public.admin_actions enable row level security;

create policy "anyone reads active gifts" on public.gift_types for select using (active);
create policy "read own profile" on public.profiles for select using (id = auth.uid());
create policy "see if I am admin" on public.admins for select using (user_id = auth.uid());

-- wishes: owners see their own, admins see all. Public reads go through the view below.
create policy "owner or admin reads wishes" on public.wishes for select using (owner = auth.uid() or public.is_admin());
create policy "signed-in user creates own pending wish" on public.wishes for insert to authenticated
  with check (owner = auth.uid() and status = 'pending' and verified = false and badge is null
              and raised_kobo = 0 and gifters = 0
              and docs = '{"id":false,"phone":false,"quote":false}'::jsonb);
-- no update or delete policy on wishes: only the admin functions below can change them.

create policy "gifter reads own gifts" on public.gifts for select using (gifter = auth.uid());
create policy "admin reads gifts" on public.gifts for select using (public.is_admin());
-- no insert or update policy on gifts: only the server (service role) writes them.

create policy "admin reads audit log" on public.admin_actions for select using (public.is_admin());

-- ---------- safe public views (these hide owner ids, documents and emails) ----------
create view public.wishes_public as
  select id, person_name, place, wish, need, goal_kobo, pay_to, (voice_path is not null) as has_voice, voice_path,
         verified, badge, raised_kobo, gifters, created_at, ends_at
  from public.wishes where status = 'live' and ends_at > now();

create view public.gift_wall as
  select g.id,
         case when g.anonymous then 'Anonymous' else g.gifter_name end as gifter_name,
         g.gift_type, g.qty, split_part(w.person_name,' ',1) as to_first_name, g.paid_at
  from public.gifts g join public.wishes w on w.id = g.wish_id
  where g.status = 'paid'
  order by g.paid_at desc limit 50;

-- ---------- admin actions (the only way to change a wish) ----------
create or replace function public.admin_set_docs(p_wish uuid, p_docs jsonb) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'not allowed' using errcode = '42501'; end if;
  if not (p_docs ?& array['id','phone','quote']) then raise exception 'bad documents'; end if;
  update public.wishes set docs = jsonb_build_object('id', (p_docs->>'id')::boolean, 'phone', (p_docs->>'phone')::boolean, 'quote', (p_docs->>'quote')::boolean) where id = p_wish;
  insert into public.admin_actions (admin_id, wish_id, action, detail) values (auth.uid(), p_wish, 'set_docs', p_docs);
end $$;

create or replace function public.admin_set_wish(p_wish uuid, p_status text, p_badge text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'not allowed' using errcode = '42501'; end if;
  if p_status not in ('pending','live','closed') then raise exception 'bad status'; end if;
  update public.wishes set status = p_status, badge = p_badge, verified = (p_badge is not null) where id = p_wish;
  insert into public.admin_actions (admin_id, wish_id, action, detail)
    values (auth.uid(), p_wish, 'set_wish', jsonb_build_object('status', p_status, 'badge', p_badge));
end $$;

-- ---------- voice notes storage ----------
insert into storage.buckets (id, name, public) values ('voices','voices',false) on conflict do nothing;
create policy "owner uploads own voice" on storage.objects for insert to authenticated
  with check (bucket_id = 'voices' and (storage.foldername(name))[1] = auth.uid()::text
              and lower(storage.extension(name)) in ('webm','m4a','mp3','ogg','wav'));
create or replace function public.voice_is_listenable(p_name text) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.wishes w where w.voice_path = p_name and w.status = 'live');
$$;
create policy "listen to live wishes or own" on storage.objects for select
  using (bucket_id = 'voices' and (public.voice_is_listenable(name)
    or (storage.foldername(name))[1] = auth.uid()::text or public.is_admin()));

-- ---------- who can call what ----------
-- Supabase gives anon and authenticated full access to new tables by default. Take it all away,
-- then give back only what is needed. The payment server uses the service role and keeps full access.
revoke all on all tables in schema public from anon, authenticated;
revoke all on all functions in schema public from anon, authenticated, public;
alter default privileges in schema public revoke all on tables from anon, authenticated;
alter default privileges in schema public revoke execute on functions from anon, authenticated, public;
grant select on public.gift_types, public.wishes_public, public.gift_wall to anon, authenticated;
grant select on public.profiles, public.admins, public.wishes, public.gifts, public.admin_actions to authenticated;
grant insert on public.wishes to authenticated;
revoke all on function public.admin_set_docs(uuid, jsonb), public.admin_set_wish(uuid, text, text) from public, anon;
grant execute on function public.admin_set_docs(uuid, jsonb), public.admin_set_wish(uuid, text, text) to authenticated;
-- is_admin() is used inside storage rules that run for visitors too. It only ever answers false for them.
grant execute on function public.is_admin() to anon, authenticated;
grant execute on function public.voice_is_listenable(text) to anon, authenticated;
