-- Meets de la web ("Agendar meet", /meet/): cada reserva queda en
-- public.meets, con todo lo que cargó quien agendó (nombre, correo, empresa,
-- de qué quiere hablar, idioma y huso horario), el día y la hora, y el
-- evento que se creó en el Google Calendar del estudio (con su link de Meet).
--
-- Se pega entero en Supabase → SQL Editor → Run, en el mismo proyecto que
-- usa la web. No depende de supabase/setup.sql ni del admin.sql del admin. Se
-- puede correr más de una vez sin romper nada.
--
-- La fila la guarda el servidor de la web (src/pages/api/meet.ts), recién
-- creado el evento, con la clave pública (sb_publishable_…), como los
-- contactos: con ella solo se pueden AGREGAR meets, con sus datos. No puede
-- leer, cambiar ni borrar nada, ni elegir el estado. El admin lee y cambia
-- con la clave secreta (service_role), desde su servidor.

-- La tabla -------------------------------------------------------------------

create table if not exists public.meets (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  -- Cuándo: el inicio y el fin (dura una hora). Se guardan en UTC; Supabase
  -- los muestra en la hora que elijas.
  starts_at timestamptz not null,
  ends_at timestamptz not null,

  -- Quién agendó: su nombre y su correo (ahí le llegó la invitación), y su
  -- empresa y de qué quiere hablar, si los escribió.
  name text not null check (char_length(name) between 1 and 100),
  email text not null check (char_length(email) <= 200 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]{2,}$'),
  company text check (char_length(company) between 1 and 100),
  details text check (char_length(details) between 1 and 2000),
  -- El idioma de la página desde la que agendó (para hablarle en el mismo) y
  -- su huso horario, como lo da su navegador (Europe/Madrid,
  -- America/Argentina/Buenos_Aires…).
  language text not null check (language in ('es', 'en', 'pt')),
  timezone text check (char_length(timezone) between 1 and 64),

  -- El evento en el Google Calendar del estudio: su id, el link para
  -- abrirlo en el calendario y el link para entrar al Meet.
  event_id text not null unique check (char_length(event_id) between 1 and 1024),
  event_url text check (char_length(event_url) <= 2000),
  meet_url text check (char_length(meet_url) <= 2000),

  -- Lo maneja el admin. Los estados:
  --   agendado    por hacerse
  --   realizado   ya se hizo
  --   cancelado   se canceló
  --   ausente     no se conectó
  status text not null default 'agendado'
    check (status in ('agendado', 'realizado', 'cancelado', 'ausente')),
  notes text check (char_length(notes) <= 5000),

  constraint meets_termina_despues check (ends_at > starts_at)
);

create index if not exists meets_starts_at_idx on public.meets (starts_at desc);

-- updated_at al día, cada vez que el admin cambia algo.
create or replace function public.meets_set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists meets_updated_at on public.meets;
create trigger meets_updated_at
  before update on public.meets
  for each row execute function public.meets_set_updated_at();

-- Permisos -------------------------------------------------------------------

alter table public.meets enable row level security;

-- La web (anon) solo puede insertar, y solo los datos del meet: ni el estado
-- ni las notas.
revoke all on public.meets from anon, authenticated;
grant insert (starts_at, ends_at, name, email, company, details, language, timezone, event_id, event_url, meet_url)
  on public.meets to anon, authenticated;

-- El admin (clave secreta) lee, cambia y borra.
grant select, insert, update, delete on public.meets to service_role;

drop policy if exists "La web puede guardar meets" on public.meets;
create policy "La web puede guardar meets"
  on public.meets
  for insert to anon, authenticated
  with check (status = 'agendado' and notes is null);

-- Que la API vea la tabla nueva enseguida.
notify pgrst, 'reload schema';
