create table public.players (
  id uuid primary key,          -- секрет игрока, наружу не отдаётся
  name text not null,
  country text not null,
  face text not null,
  taps bigint not null default 0,
  updated_at timestamptz not null default now()
);
alter table public.players enable row level security;  -- прямого доступа к таблице нет
revoke all on public.players from anon, authenticated;

create function public.submit(p_id uuid, p_name text, p_country text, p_face text, p_delta int)
returns json language plpgsql security definer set search_path = '' as $$
declare r public.players; ok int; nm text := left(btrim(p_name), 16);
begin
  if p_id is null or coalesce(nm,'') = '' or p_country !~ '^[A-Z]{2}$' or char_length(p_face) not between 1 and 8 then
    raise exception 'bad input';
  end if;
  insert into public.players(id,name,country,face,updated_at)
    values (p_id,nm,p_country,p_face, now() - interval '3 seconds')
    on conflict (id) do nothing;
  select * into r from public.players where id = p_id for update;
  -- защита от накрутки: не больше 15 тапов в секунду
  ok := greatest(0, least(coalesce(p_delta,0), 200, floor(extract(epoch from now() - r.updated_at) * 15)::int));
  update public.players set name = nm, country = p_country, face = p_face, taps = taps + ok,
    updated_at = case when ok > 0 then now() else updated_at end
    where id = p_id;
  return json_build_object('accepted', ok, 'total', r.taps + ok);
end $$;

create function public.top_players()
returns table(name text, country text, face text, taps bigint)
language sql security definer set search_path = '' as $$
  select p.name, p.country, p.face, p.taps from public.players p where p.taps > 0 order by p.taps desc limit 20
$$;

grant execute on function public.submit(uuid,text,text,text,int) to anon;
grant execute on function public.top_players() to anon;
