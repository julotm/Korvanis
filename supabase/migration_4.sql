-- Mitad — mise à jour 4 : taxi partagé vers/depuis l'aéroport + inscription réservée à Esade

-- 1. Catégories d'annonces (les billets de boîte restent 'club')
alter table public.listings
  add column if not exists category text not null default 'club'
    check (category in ('club', 'taxi')),
  add column if not exists origin text
    check (origin is null or origin in ('santcugat', 'center')),
  add column if not exists direction text
    check (direction is null or direction in ('to_airport', 'from_airport')),
  add column if not exists depart_time time,
  add column if not exists terminal text
    check (terminal is null or terminal in ('T1', 'T2'));

alter table public.listings drop constraint if exists taxi_fields;
alter table public.listings add constraint taxi_fields check (
  category <> 'taxi'
  or (origin is not null and direction is not null and depart_time is not null
      and kind = 'want' and quantity between 1 and 3)
);

create index if not exists listings_cat_idx on public.listings (category, status, event_date);

-- 2. Inscription réservée aux adresses @alumni.esade.edu (les comptes existants ne changent pas)
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
declare ph text;
begin
  if lower(coalesce(new.email, '')) not like '%@alumni.esade.edu' then
    raise exception 'esade_only';
  end if;
  insert into public.profiles (id, pseudo)
  values (
    new.id,
    coalesce(nullif(trim(new.raw_user_meta_data->>'pseudo'), ''), 'user' || substr(new.id::text, 1, 6))
  );
  ph := nullif(trim(new.raw_user_meta_data->>'phone'), '');
  if ph is not null and ph ~ '^\+[0-9]{8,15}$' then
    insert into public.contacts (user_id, phone) values (new.id, ph);
  end if;
  return new;
end $$;
