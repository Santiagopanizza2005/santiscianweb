// Agendar un meet sobre un proyecto, desde Monitor. Como la página "Agendar
// meet" (src/pages/api/meet.ts), con los mismos horarios, pero sin pedir
// datos: la invitación le llega al correo que ya tenemos del cliente (lo da
// client_access_meet_contact, en Supabase) y el cliente solo escribe para
// qué es y elige el día y la hora. El meet queda guardado con el proyecto.
// - GET ?proyecto=<id>: a qué correo llega la invitación y los horarios.
// - POST: lo agenda (si el horario se ocupó, 409).
// Sin las claves de Google, en `astro dev` funciona de prueba (no crea nada).
// En modo muestra (src/lib/muestra.ts), lo mismo: los horarios de la agenda
// sin mirar el calendario, y agendar no crea nada ni manda invitaciones.
import type { APIRoute } from "astro";
import { rpc } from "../../../lib/acceso";
import { comoSiGuardara, leer, proyectoDe, responder, sesion, texto } from "../../../lib/acciones";
import { CORREO_MUESTRA, esMuestra, proyectoMuestra } from "../../../lib/muestra";
import { DURACION, horariosLibres, ultimoDia, ventana } from "../../../lib/agenda";
import { conectado, crearMeet, ocupados } from "../../../lib/google";
import { IDIOMAS, type Idioma } from "../../../lib/idioma";

export const prerender = false;

type Contacto = { nombre: string; correo: string | null; empresa: string; proyecto: string };

/** De prueba: en `astro dev` sin las claves de Google. */
const deMentira = (): boolean => !conectado() && import.meta.env.DEV;

const ofrecidos = async (ahora: number): Promise<number[]> =>
  horariosLibres(deMentira() ? [] : await ocupados(...ventana(ahora)), ahora);

/** El huso horario de quien agenda ("Europe/Madrid"), si es uno que existe. */
const husoDe = (valor: unknown): string | undefined => {
  const zona = texto(valor, 64);
  if (!zona) return undefined;
  try {
    return new Intl.DateTimeFormat("en", { timeZone: zona }).resolvedOptions().timeZone;
  } catch {
    return undefined;
  }
};

const contactoDe = (token: string, proyecto: string) =>
  rpc<Contacto | null>("client_access_meet_contact", { p_token: token, p_project: proyecto });

export const GET: APIRoute = async ({ url, cookies }) => {
  const s = sesion(cookies);
  if ("error" in s) return s.error;
  const proyecto = proyectoDe(url.searchParams.get("proyecto"));
  if (!proyecto) return responder({ error: "datos" }, 400);
  if (esMuestra(s.token)) {
    if (!proyectoMuestra(proyecto)) return responder({ error: "no-esta" }, 404);
    const ahora = Date.now();
    return responder({
      correo: CORREO_MUESTRA,
      horarios: horariosLibres([], ahora).map((t) => new Date(t).toISOString()),
      hasta: ultimoDia(ahora),
      duracion: DURACION,
    });
  }
  if (!conectado() && !deMentira()) return responder({ error: "sin-google" }, 503);
  try {
    const contacto = await contactoDe(s.token, proyecto);
    if (!contacto) return responder({ error: "no-esta" }, 404);
    const ahora = Date.now();
    return responder({
      correo: contacto.correo,
      horarios: (await ofrecidos(ahora)).map((t) => new Date(t).toISOString()),
      hasta: ultimoDia(ahora),
      duracion: DURACION,
      ...(deMentira() && { prueba: true }),
    });
  } catch (e) {
    console.error("No se pudo armar la agenda del proyecto:", e);
    return responder({ error: "servicio" }, 503);
  }
};

const ETIQUETAS: Record<Idioma, { proyecto: string; correo: string }> = {
  es: { proyecto: "Proyecto", correo: "Correo" },
  en: { proyecto: "Project", correo: "Email" },
  pt: { proyecto: "Projeto", correo: "E-mail" },
};

export const POST: APIRoute = async ({ request, cookies }) => {
  const s = sesion(cookies);
  if ("error" in s) return s.error;
  const datos = await leer(request);
  const proyecto = proyectoDe(datos?.proyecto);
  const titulo = texto(datos?.titulo, 200);
  const inicio = Date.parse(texto(datos?.inicio, 40));
  const idioma: Idioma = IDIOMAS.includes(datos?.idioma as Idioma) ? (datos?.idioma as Idioma) : "es";
  if (!proyecto || !titulo || !Number.isFinite(inicio)) return responder({ error: "datos" }, 400);
  if (esMuestra(s.token)) {
    if (!proyectoMuestra(proyecto)) return responder({ error: "no-esta" }, 404);
    if (!horariosLibres([], Date.now()).includes(inicio)) return responder({ error: "ocupado" }, 409);
    return comoSiGuardara({ meet: null, correo: CORREO_MUESTRA });
  }
  if (!conectado() && !deMentira()) return responder({ error: "sin-google" }, 503);

  try {
    const contacto = await contactoDe(s.token, proyecto);
    if (!contacto) return responder({ error: "no-esta" }, 404);
    if (!contacto.correo) return responder({ error: "sin-correo" }, 409);
    if (!(await ofrecidos(Date.now())).includes(inicio)) return responder({ error: "ocupado" }, 409);
    if (deMentira()) {
      await new Promise((listo) => setTimeout(listo, 700));
      return responder({ meet: null, correo: contacto.correo, prueba: true });
    }
    const e = ETIQUETAS[idioma];
    const fin = inicio + DURACION * 60_000;
    const meet = await crearMeet({
      inicio,
      fin,
      titulo: `Ublyo × ${contacto.empresa}: ${titulo}`,
      descripcion: `${titulo}\n\n${e.proyecto}: ${contacto.proyecto}\n${e.correo}: ${contacto.correo}`,
      invitado: { correo: contacto.correo, nombre: contacto.nombre },
    });
    // Si Supabase falla, se anota y sigue: el meet ya está en el calendario y
    // la invitación, enviada.
    await rpc<boolean>("client_access_meet_save", {
      p_token: s.token,
      p_project: proyecto,
      p_starts: new Date(inicio).toISOString(),
      p_ends: new Date(fin).toISOString(),
      p_title: titulo,
      p_language: idioma,
      p_timezone: husoDe(datos?.zona) ?? null,
      p_event_id: meet.id,
      p_event_url: meet.evento,
      p_meet_url: meet.link,
    })
      .then((ok) => ok || console.error(`Supabase no guardó el meet ${meet.id} del proyecto ${proyecto}`))
      .catch((error) => console.error(error));
    return responder({ meet: meet.link, correo: contacto.correo });
  } catch (error) {
    console.error(error);
    return responder({ error: "google" }, 502);
  }
};
