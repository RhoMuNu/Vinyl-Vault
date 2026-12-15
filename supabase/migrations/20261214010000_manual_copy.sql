-- A collector's description is private until a catalog release is identified.
alter table public.owned_copies add column pressing text;

create function public.add_manual_copy(
  copy_id uuid, artist_name text, album_title text,
  media_format public.music_format, pressing_text text
) returns void
language plpgsql security invoker set search_path = ''
as $$
declare
  matched_album uuid;
begin
  -- Serialize identical album lookups without imposing uniqueness on the catalog.
  perform pg_advisory_xact_lock(hashtextextended(lower(artist_name || '/' || album_title), 0));
  if exists (select 1 from public.owned_copies where id = copy_id) then
    return;
  end if;

  select id into matched_album from public.albums
    where lower(artist) = lower(artist_name) and lower(title) = lower(album_title)
    order by id limit 1;
  if matched_album is null then
    insert into public.albums (artist, title) values (artist_name, album_title)
      returning id into matched_album;
  end if;

  insert into public.owned_copies (id, album_id, format, pressing)
    values (copy_id, matched_album, media_format, nullif(btrim(pressing_text), ''));
end;
$$;

revoke execute on function public.add_manual_copy from public, anon;
grant execute on function public.add_manual_copy to authenticated;
