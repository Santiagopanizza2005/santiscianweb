-- Formularios de la web: correos del newsletter y mensajes de contacto.
-- Se pega entero en Supabase → SQL Editor → Run. Se puede correr más de una
-- vez sin romper nada.
--
-- La web usa la clave pública (sb_publishable_…): con ella solo se pueden
-- AGREGAR filas. No se puede leer, cambiar ni borrar nada. Los datos se ven en
-- el panel de Supabase (Table Editor).

-- Newsletter ---------------------------------------------------------------

create table if not exists public.newsletter_subscribers (
  id bigint generated always as identity primary key,
  email text not null
    check (char_length(email) <= 254 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  created_at timestamptz not null default now()
);

-- Cada correo se guarda una sola vez (sin importar mayúsculas).
create unique index if not exists newsletter_subscribers_email_key
  on public.newsletter_subscribers (lower(email));

-- Contacto -----------------------------------------------------------------

create table if not exists public.contact_messages (
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) between 1 and 100),
  email text not null
    check (char_length(email) <= 200 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  message text not null check (char_length(message) between 1 and 3000),
  created_at timestamptz not null default now()
);

-- Permisos -----------------------------------------------------------------

alter table public.newsletter_subscribers enable row level security;
alter table public.contact_messages enable row level security;

-- La web (anon) solo puede insertar, y solo las columnas del formulario.
revoke all on public.newsletter_subscribers, public.contact_messages from anon, authenticated;
grant insert (email) on public.newsletter_subscribers to anon, authenticated;
grant insert (name, email, message) on public.contact_messages to anon, authenticated;

-- La clave secreta (service_role) puede leer y borrar, por si después se
-- arma un panel o se exportan los correos.
grant select, insert, delete on public.newsletter_subscribers, public.contact_messages to service_role;

drop policy if exists "La web puede sumar correos" on public.newsletter_subscribers;
create policy "La web puede sumar correos"
  on public.newsletter_subscribers
  for insert to anon, authenticated
  with check (char_length(email) <= 254);

drop policy if exists "La web puede mandar mensajes" on public.contact_messages;
create policy "La web puede mandar mensajes"
  on public.contact_messages
  for insert to anon, authenticated
  with check (char_length(message) <= 3000);
