// Google Calendar, desde el servidor (src/pages/api/meet.ts): lo ocupado del
// calendario y crear un meet (el evento con su link de Google Meet; Google le
// manda la invitación por correo a quien agendó).
// Entra con la cuenta de Google del estudio: GOOGLE_CLIENT_ID y
// GOOGLE_CLIENT_SECRET (el cliente OAuth) y GOOGLE_REFRESH_TOKEN (el permiso
// que dio esa cuenta, una sola vez, con scripts/conectar-google.mjs). Son
// secretas: no llegan nunca al navegador. Cómo sacarlas: .env.example.
import { GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_REFRESH_TOKEN } from "astro:env/server";
import type { Bloque } from "./agenda";

const API = "https://www.googleapis.com/calendar/v3";
/** El calendario principal de la cuenta. */
const CALENDARIO = "primary";

/** Si están las tres claves. */
export const conectado = (): boolean => Boolean(GOOGLE_CLIENT_ID && GOOGLE_CLIENT_SECRET && GOOGLE_REFRESH_TOKEN);

// Cada permiso de acceso dura una hora: se guarda y se pide otro un minuto
// antes de que venza.
let acceso: { token: string; vence: number } | null = null;

const token = async (): Promise<string> => {
  if (acceso && acceso.vence > Date.now() + 60_000) return acceso.token;
  const respuesta = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: GOOGLE_CLIENT_ID ?? "",
      client_secret: GOOGLE_CLIENT_SECRET ?? "",
      refresh_token: GOOGLE_REFRESH_TOKEN ?? "",
      grant_type: "refresh_token",
    }),
  });
  // invalid_grant: el permiso se revocó o venció; hay que volver a correr
  // scripts/conectar-google.mjs.
  if (!respuesta.ok) throw new Error(`Google no dio acceso (${respuesta.status}): ${await respuesta.text()}`);
  const { access_token, expires_in } = (await respuesta.json()) as { access_token: string; expires_in: number };
  acceso = { token: access_token, vence: Date.now() + expires_in * 1000 };
  return access_token;
};

const pedir = async <T>(ruta: string, init: RequestInit = {}): Promise<T> => {
  const respuesta = await fetch(API + ruta, {
    ...init,
    headers: { Authorization: `Bearer ${await token()}`, "Content-Type": "application/json" },
  });
  if (!respuesta.ok) throw new Error(`Google Calendar respondió ${respuesta.status}: ${await respuesta.text()}`);
  return (await respuesta.json()) as T;
};

/** Los tramos ocupados del calendario entre esos dos instantes (ms). */
export const ocupados = async (desde: number, hasta: number): Promise<Bloque[]> => {
  const respuesta = await pedir<{
    calendars: Record<string, { busy?: { start: string; end: string }[]; errors?: unknown[] }>;
  }>("/freeBusy", {
    method: "POST",
    body: JSON.stringify({
      timeMin: new Date(desde).toISOString(),
      timeMax: new Date(hasta).toISOString(),
      items: [{ id: CALENDARIO }],
    }),
  });
  const calendario = respuesta.calendars[CALENDARIO];
  if (!calendario || calendario.errors?.length) {
    throw new Error(`Google Calendar no dio lo ocupado: ${JSON.stringify(calendario?.errors)}`);
  }
  return (calendario.busy ?? []).map((b) => ({ desde: Date.parse(b.start), hasta: Date.parse(b.end) }));
};

type Evento = {
  id: string;
  htmlLink?: string;
  hangoutLink?: string;
  conferenceData?: { entryPoints?: { entryPointType: string; uri: string }[] };
};

/** El link para entrar al Meet del evento, si ya está. */
const linkDe = (evento: Evento): string | null =>
  evento.conferenceData?.entryPoints?.find((p) => p.entryPointType === "video")?.uri ?? evento.hangoutLink ?? null;

/**
 * El evento creado: su id, el link para abrirlo en el calendario y el link
 * del Meet (null si Google todavía no lo armó: igual va en la invitación).
 */
export type MeetCreado = { id: string; evento: string | null; link: string | null };

/**
 * Crea el evento con un Google Meet nuevo e invita a esa persona: Google le
 * manda la invitación (con el link) a su correo.
 */
export const crearMeet = async (meet: {
  inicio: number;
  fin: number;
  titulo: string;
  descripcion: string;
  invitado: { correo: string; nombre: string };
}): Promise<MeetCreado> => {
  const evento = await pedir<Evento>(`/calendars/${CALENDARIO}/events?conferenceDataVersion=1&sendUpdates=all`, {
    method: "POST",
    body: JSON.stringify({
      summary: meet.titulo,
      description: meet.descripcion,
      start: { dateTime: new Date(meet.inicio).toISOString() },
      end: { dateTime: new Date(meet.fin).toISOString() },
      attendees: [{ email: meet.invitado.correo, displayName: meet.invitado.nombre }],
      conferenceData: {
        createRequest: { requestId: crypto.randomUUID(), conferenceSolutionKey: { type: "hangoutsMeet" } },
      },
      // Para distinguir en el calendario los que llegan desde la web.
      extendedProperties: { private: { origen: "web" } },
    }),
  });
  // Google arma el Meet aparte: si todavía no está, se vuelve a mirar.
  let link = linkDe(evento);
  for (let vuelta = 0; !link && vuelta < 3; vuelta++) {
    await new Promise((listo) => setTimeout(listo, 700));
    link = linkDe(await pedir<Evento>(`/calendars/${CALENDARIO}/events/${encodeURIComponent(evento.id)}`));
  }
  return { id: evento.id, evento: evento.htmlLink ?? null, link };
};
