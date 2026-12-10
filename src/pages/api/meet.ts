// La agenda de la página "Agendar meet" (src/pages/meet.astro):
// - GET: los horarios que se ofrecen (las reglas, en src/lib/agenda.ts).
// - POST: agenda uno. Vuelve a mirar el calendario y solo acepta un horario
//   que se ofrece en ese momento (si se ocupó, 409); después crea el evento
//   con su Google Meet en el calendario del estudio, y Google le manda la
//   invitación a quien agendó (src/lib/google.ts). Por último lo guarda en
//   Supabase, con todos sus datos (src/lib/meets.ts).
// Corre en el servidor (en Vercel), no en el build: mira el calendario en el
// momento. Sin las claves de Google (ver .env.example), en `astro dev`
// funciona de prueba: la agenda como si el calendario estuviera vacío, y
// agendar no crea nada. Publicada sin las claves, responde 503 y la página
// ofrece el formulario de contacto.
import type { APIRoute } from "astro";
import { DURACION, horariosLibres, ultimoDia, ventana } from "../../lib/agenda";
import { conectado, crearMeet, ocupados } from "../../lib/google";
import { IDIOMAS, type Idioma, type Textos } from "../../lib/idioma";
import { guardarMeet } from "../../lib/meets";

export const prerender = false;

const responder = (cuerpo: unknown, status = 200): Response =>
  new Response(JSON.stringify(cuerpo), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });

/** De prueba: en `astro dev` sin las claves de Google. */
const deMentira = (): boolean => !conectado() && import.meta.env.DEV;

/** Lo que se ofrece ahora, según el calendario (vacío, de prueba). */
const ofrecidos = async (ahora: number): Promise<number[]> =>
  horariosLibres(deMentira() ? [] : await ocupados(...ventana(ahora)), ahora);

export const GET: APIRoute = async () => {
  if (!conectado() && !deMentira()) return responder({ error: "sin-google" }, 503);
  const ahora = Date.now();
  try {
    return responder({
      horarios: (await ofrecidos(ahora)).map((t) => new Date(t).toISOString()),
      hasta: ultimoDia(ahora),
      duracion: DURACION,
      ...(deMentira() && { prueba: true }),
    });
  } catch (error) {
    console.error(error);
    return responder({ error: "google" }, 502);
  }
};

// Para la descripción del evento: los datos, en el idioma de quien agendó
// (la invitación le llega a esa persona).
const ETIQUETAS: Textos<Record<"nombre" | "empresa" | "correo", string>> = {
  es: { nombre: "Nombre", empresa: "Empresa", correo: "Correo" },
  en: { nombre: "Name", empresa: "Company", correo: "Email" },
  pt: { nombre: "Nome", empresa: "Empresa", correo: "E-mail" },
};

const CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Un texto del pedido, sin espacios de más y con un largo máximo. */
const texto = (valor: unknown, largo: number): string =>
  typeof valor === "string" ? valor.trim().slice(0, largo) : "";

/** El huso horario de quien agendó ("Europe/Madrid"), si es uno que existe. */
const husoDe = (valor: unknown): string | undefined => {
  const zona = texto(valor, 64);
  if (!zona) return undefined;
  try {
    return new Intl.DateTimeFormat("en", { timeZone: zona }).resolvedOptions().timeZone;
  } catch {
    return undefined;
  }
};

export const POST: APIRoute = async ({ request }) => {
  const datos = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!datos) return responder({ error: "datos" }, 400);
  const inicio = Date.parse(texto(datos.inicio, 40));
  const nombre = texto(datos.nombre, 100);
  const correo = texto(datos.correo, 200);
  const empresa = texto(datos.empresa, 100);
  const mensaje = texto(datos.mensaje, 2000);
  const idioma: Idioma = IDIOMAS.includes(datos.idioma as Idioma) ? (datos.idioma as Idioma) : "es";
  if (!Number.isFinite(inicio) || !nombre || !CORREO.test(correo)) return responder({ error: "datos" }, 400);
  // El campo escondido: lo completan los robots, no las personas. Se les
  // contesta que salió bien, sin agendar nada.
  if (texto(datos.sitio, 200)) return responder({ meet: null });
  if (!conectado() && !deMentira()) return responder({ error: "sin-google" }, 503);

  try {
    if (!(await ofrecidos(Date.now())).includes(inicio)) return responder({ error: "ocupado" }, 409);
    if (deMentira()) {
      await new Promise((listo) => setTimeout(listo, 700));
      return responder({ meet: null, prueba: true });
    }
    const e = ETIQUETAS[idioma];
    const fin = inicio + DURACION * 60_000;
    const meet = await crearMeet({
      inicio,
      fin,
      titulo: `Ublyo × ${empresa || nombre}`,
      descripcion: [
        mensaje,
        `${e.nombre}: ${nombre}${empresa ? `\n${e.empresa}: ${empresa}` : ""}\n${e.correo}: ${correo}`,
      ]
        .filter(Boolean)
        .join("\n\n"),
      invitado: { correo, nombre },
    });
    // Si Supabase falla, se anota y sigue: el meet ya está en el calendario y
    // la invitación, enviada.
    await guardarMeet({
      starts_at: new Date(inicio).toISOString(),
      ends_at: new Date(fin).toISOString(),
      name: nombre,
      email: correo,
      company: empresa || undefined,
      details: mensaje || undefined,
      language: idioma,
      timezone: husoDe(datos.zona),
      event_id: meet.id,
      event_url: meet.evento ?? undefined,
      meet_url: meet.link ?? undefined,
    }).catch((error) => console.error(error));
    return responder({ meet: meet.link });
  } catch (error) {
    console.error(error);
    return responder({ error: "google" }, 502);
  }
};
