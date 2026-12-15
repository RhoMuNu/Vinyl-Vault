create type public.music_format as enum ('vinyl', 'cd', 'cassette');

create table public.albums (
  id uuid primary key default gen_random_uuid(),
  artist text not null check (btrim(artist) <> ''),
  title text not null check (btrim(title) <> '')
);

create table public.releases (
  id uuid primary key default gen_random_uuid(),
  album_id uuid not null references public.albums,
  format public.music_format not null,
  label text,
  catalog_number text,
  barcode text,
  country text,
  release_year smallint check (release_year between 1000 and 9999),
  source text,
  external_id text,
  check ((source is null) = (external_id is null)),
  unique (source, external_id),
  unique (id, album_id, format)
);

create table public.owned_copies (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users on delete cascade,
  album_id uuid not null references public.albums,
  format public.music_format not null,
  release_id uuid,
  condition text,
  purchase_price numeric(12, 2) check (purchase_price >= 0),
  currency text check (currency ~ '^[A-Z]{3}$'),
  notes text,
  created_at timestamptz not null default now(),
  -- An unknown pressing is valid. A known pressing must match both album and format.
  foreign key (release_id, album_id, format)
    references public.releases (id, album_id, format)
);

create index owned_copies_owner_album on public.owned_copies (owner_id, album_id);
create index releases_album on public.releases (album_id);

alter table public.albums enable row level security;
alter table public.releases enable row level security;
alter table public.owned_copies enable row level security;

revoke all on public.albums, public.releases, public.owned_copies from public, anon, authenticated;
grant select, insert on public.albums, public.releases to authenticated;
grant select, insert, update, delete on public.owned_copies to authenticated;

create policy "Collectors can read albums" on public.albums
  for select to authenticated using (true);
create policy "Collectors can add albums" on public.albums
  for insert to authenticated with check (true);
create policy "Collectors can read releases" on public.releases
  for select to authenticated using (true);
create policy "Collectors can add releases" on public.releases
  for insert to authenticated with check (true);

create policy "Collectors manage only their own copies" on public.owned_copies
  for all to authenticated
  using (owner_id = (select auth.uid()))
  with check (owner_id = (select auth.uid()));
