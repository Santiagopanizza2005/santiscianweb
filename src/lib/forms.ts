// Envío del formulario de contacto a Supabase. La tabla y sus permisos están
// en supabase/setup.sql: con la clave pública solo se pueden agregar filas,
// no leerlas.
// Si algo falla, lanza un error: el formulario lo muestra y deja reintentar.
import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from "astro:env/client";
import type { Idioma } from "./idioma";

// Inserta una fila con la API REST de Supabase (sin cargar supabase-js: con un
// fetch alcanza). "return=minimal" pide que no devuelva la fila: la web no
// tiene permiso para leerla.
async function insert(table: string, row: Record<string, string>): Promise<Response> {
  if (!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY) {
    throw new Error("Faltan SUPABASE_URL o SUPABASE_PUBLISHABLE_KEY");
  }
  return fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
    method: "POST",
    headers: {
      apikey: SUPABASE_PUBLISHABLE_KEY,
      Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify(row),
  });
}

// Un contacto del formulario (una fila de la tabla leads): quién escribe, lo
// que pidió y su correo o su WhatsApp, uno de los dos: por ahí se le contesta.
// El número va con "+" y el código de país. El servicio y el presupuesto, con
// su clave fija; la fecha, AAAA-MM-DD. El estado no se manda: arranca en
// "nuevo" y lo cambia el admin.
export type Lead = {
  name: string;
  company?: string;
  service: string;
  budget: string;
  deadline: string;
  details?: string;
  language: Idioma;
} & ({ email: string; whatsapp?: never } | { whatsapp: string; email?: never });

export async function sendLead(lead: Lead): Promise<void> {
  const response = await insert("leads", { ...lead } as Record<string, string>);
  if (!response.ok) throw new Error(`No se pudo enviar (${response.status})`);
}
