-- Contactos de la web: cada vez que alguien manda el formulario de contacto
-- queda una fila en public.leads, con su correo o su WhatsApp (por ahí se le
-- contesta) y lo que pidió. El estado (nuevo, contactado, cliente…) lo va
-- cambiando el admin.
--
-- Se pega entero en Supabase → SQL Editor → Run. Se puede correr más de una
-- vez sin romper nada. Si venía de antes, pasa los mensajes de la tabla vieja
-- (contact_messages) a la nueva y la borra; el newsletter, solo si está vacío.
--
-- La web usa la clave pública (sb_publishable_…): con ella solo se pueden
-- AGREGAR contactos, con lo que pide el formulario. No puede leer, cambiar ni
-- borrar nada, ni elegir el estado. El admin lee y cambia con la clave
-- secreta (service_role), desde su servidor.

-- La tabla -------------------------------------------------------------------

create table if not exists public.leads (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  -- Quién escribe.
  name text not null check (char_length(name) between 1 and 100),
  company text check (char_length(company) between 1 and 200),

  -- Por dónde contestarle: su correo o su WhatsApp, uno solo. El número va
  -- con "+" y el código de país (+5491112345678). "channel" se completa
  -- solo, según cuál de los dos trajo: 'email' o 'whatsapp'.
  email text check (char_length(email) <= 254 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  whatsapp text check (whatsapp ~ '^\+[1-9][0-9]{7,14}$'),
  channel text generated always as (case when whatsapp is not null then 'whatsapp' else 'email' end) stored,

  -- Lo que pidió. El servicio y el presupuesto van con una clave fija, igual
  -- en los tres idiomas de la web, para poder agrupar y filtrar.
  service text check (service in ('consultoria', 'desarrollo', 'mantenimiento')),
  budget text check (budget in ('menos-2k', '2k-5k', '5k-10k', '10k-20k', 'mas-20k')),
  deadline date,
  details text check (char_length(details) between 1 and 3000),
  -- El idioma de la página desde la que escribió: para contestarle en el mismo.
  language text check (language in ('es', 'en', 'pt')),

  -- Lo maneja el admin. Los estados, en orden:
  --   nuevo         recién llegado, sin contestar
  --   contactado    ya se le escribió
  --   conversacion  hay ida y vuelta
  --   propuesta     se le mandó presupuesto
  --   cliente       cliente activo
  --   descartado    no avanzó
  status text not null default 'nuevo'
    check (status in ('nuevo', 'contactado', 'conversacion', 'propuesta', 'cliente', 'descartado')),
  notes text check (char_length(notes) <= 5000),

  constraint leads_correo_o_whatsapp check ((email is null) <> (whatsapp is null))
);

create index if not exists leads_created_at_idx on public.leads (created_at desc);

-- updated_at al día, cada vez que el admin cambia algo.
create or replace function public.leads_set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists leads_updated_at on public.leads;
create trigger leads_updated_at
  before update on public.leads
  for each row execute function public.leads_set_updated_at();

-- Lo de antes ------------------------------------------------------------------

-- Los mensajes de la tabla vieja pasan a la nueva, con su fecha. El mensaje
-- entero queda en "details"; el servicio, el presupuesto y la fecha que
-- pidieron están escritos ahí adentro.
do $$
declare
  con_whatsapp boolean;
begin
  if to_regclass('public.contact_messages') is null then
    return;
  end if;
  select exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'contact_messages' and column_name = 'whatsapp'
  ) into con_whatsapp;
  if con_whatsapp then
    execute $q$
      insert into public.leads (name, email, whatsapp, details, created_at)
      select name, case when whatsapp is null then email end, whatsapp, message, created_at
      from public.contact_messages
      where email is not null or whatsapp is not null
    $q$;
  else
    execute $q$
      insert into public.leads (name, email, details, created_at)
      select name, email, message, created_at
      from public.contact_messages
      where email is not null
    $q$;
  end if;
  drop table public.contact_messages;
end;
$$;

-- El newsletter ya no está en la web. Se borra solo si no tiene ningún
-- correo: si tiene, queda, para no perderlos (exportalos desde el Table
-- Editor y después borrala a mano).
do $$
begin
  if to_regclass('public.newsletter_subscribers') is null then
    return;
  end if;
  if exists (select 1 from public.newsletter_subscribers) then
    raise notice 'newsletter_subscribers tiene correos: no se borró.';
  else
    drop table public.newsletter_subscribers;
  end if;
end;
$$;

-- Permisos -------------------------------------------------------------------

alter table public.leads enable row level security;

-- La web (anon) solo puede insertar, y solo las columnas del formulario: ni
-- el estado ni las notas.
revoke all on public.leads from anon, authenticated;
grant insert (name, company, email, whatsapp, service, budget, deadline, details, language)
  on public.leads to anon, authenticated;

-- El admin (clave secreta) lee, cambia y borra.
grant select, insert, update, delete on public.leads to service_role;

drop policy if exists "La web puede mandar contactos" on public.leads;
create policy "La web puede mandar contactos"
  on public.leads
  for insert to anon, authenticated
  with check (status = 'nuevo' and notes is null);

-- Que la API vea la tabla nueva enseguida.
notify pgrst, 'reload schema';
