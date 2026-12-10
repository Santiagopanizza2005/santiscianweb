// Guarda cada meet agendado en Supabase (la tabla public.meets: el SQL está
// en supabase/meets.sql). Lo llama el servidor (src/pages/api/meet.ts),
// recién creado el evento en Google Calendar. Va con la clave pública, como
// los contactos (src/lib/forms.ts): con ella solo se pueden agregar filas,
// no leerlas.
// Si falla, lanza un error: quien llama lo anota y sigue, porque el meet ya
// está en el calendario y la invitación, enviada.
import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from "astro:env/client";
import type { Idioma } from "./idioma";

/**
 * Un meet agendado (una fila de la tabla meets). Las fechas, en ISO; lo que
 * no escribió (empresa, mensaje), sin poner. El estado no se manda: arranca
 * en "agendado" y lo cambia el admin.
 */
export type Meet = {
  starts_at: string;
  ends_at: string;
  name: string;
  email: string;
  company?: string;
  details?: string;
  language: Idioma;
  timezone?: string;
  event_id: string;
  event_url?: string;
  meet_url?: string;
};

export async function guardarMeet(meet: Meet): Promise<void> {
  if (!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY) {
    throw new Error("Faltan SUPABASE_URL o SUPABASE_PUBLISHABLE_KEY: el meet no quedó en Supabase");
  }
  // "return=minimal": que no devuelva la fila (la clave pública no la puede
  // leer). Si Supabase tarda, no deja esperando a quien agendó.
  const respuesta = await fetch(`${SUPABASE_URL}/rest/v1/meets`, {
    method: "POST",
    headers: {
      apikey: SUPABASE_PUBLISHABLE_KEY,
      Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify(meet),
    signal: AbortSignal.timeout(8000),
  });
  if (!respuesta.ok) {
    throw new Error(`Supabase no guardó el meet ${meet.event_id} (${respuesta.status}): ${await respuesta.text()}`);
  }
}
