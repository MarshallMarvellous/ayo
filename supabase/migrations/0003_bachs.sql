-- Ayo 0003: payments now go through Bachs. We save Bachs's checkout id next to each gift so the webhook can find it.
alter table public.gifts add column if not exists provider_ref text unique;
