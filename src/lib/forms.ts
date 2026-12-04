// Envío de los formularios de la web (ventanas Newsletter, "Únete" y
// Contacto) a Supabase. Las tablas y sus permisos están en supabase/setup.sql:
// con la clave pública solo se pueden agregar filas, no leerlas.
// Si algo falla, las funciones lanzan un error: el formulario lo muestra y
// deja reintentar.
import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from "astro:env/client";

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

export async function subscribe(email: string): Promise<void> {
  const response = await insert("newsletter_subscribers", { email });
  // 409: ese correo ya estaba suscripto. Para la persona es lo mismo: ya está
  // dentro.
  if (response.ok || response.status === 409) return;
  throw new Error(`No se pudo suscribir (${response.status})`);
}

export interface ContactMessage {
  name: string;
  email: string;
  message: string;
}

export async function sendMessage(message: ContactMessage): Promise<void> {
  const response = await insert("contact_messages", { ...message });
  if (!response.ok) throw new Error(`No se pudo enviar (${response.status})`);
}
