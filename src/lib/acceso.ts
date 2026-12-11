// Monitor y Guardia: las páginas de los clientes (src/components/Sistema.astro,
// en /monitor/ y /guardia/ y sus versiones en inglés y portugués). Se entra
// con la contraseña de acceso del cliente, la misma para las dos (la genera
// el admin, en la ficha del cliente).
// La contraseña la revisa Supabase (las funciones client_access_* de
// admin/supabase/admin.sql): la web va con la clave pública, que no puede
// leer ninguna tabla. Si es la de un cliente, Supabase abre una sesión de 12
// horas y devuelve un token; la web lo guarda en una cookie que el
// JavaScript de la página no puede leer (httpOnly), que solo viaja por HTTPS
// y no se manda desde otras webs (SameSite). De la sesión, Supabase guarda
// solo el hash del token. Cada vez que se abre una de las páginas se
// pregunta de nuevo si la sesión sigue valiendo (se cierra con "Cerrar
// sesión", a las 12 horas o al generar otra contraseña en el admin) y, con
// la misma llamada, lo que ve el cliente: sus proyectos, con lo justo. Cada
// proyecto tiene su página (/monitor/<id>/, abrirProyecto), con el acceso de
// prueba, el checklist y los documentos; los documentos los abre
// src/pages/api/acceso/documento/[id].ts.
// Con la contraseña de muestra se entra a una empresa inventada, para
// enseñar cómo se ve (src/lib/muestra.ts): no pasa por Supabase.
// Las páginas corren en el servidor (no se arman en el build), no se guardan
// en ningún caché ni las indexan los buscadores, y Astro rechaza los
// formularios que llegan desde otra web (security.checkOrigin).
import type { AstroCookies, AstroGlobal } from "astro";
import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from "astro:env/client";
import { SISTEMAS } from "../data/sistemas";
import { idiomaDe } from "./idioma";
import { MUESTRA_TOKEN, esClaveMuestra, esMuestra, panelMuestra, proyectoMuestra } from "./muestra";
import type { Detalle, Proyecto } from "./proyectos";

/** En producción, con el prefijo __Host-: solo por HTTPS y solo de este dominio. */
const COOKIE = import.meta.env.PROD ? "__Host-ublyo_acceso" : "ublyo_acceso";
/** Las mismas opciones al ponerla y al borrarla. */
const OPCIONES = { httpOnly: true, secure: import.meta.env.PROD, sameSite: "lax", path: "/" } as const;
/**
 * Borra la cookie de la sesión. Con las mismas opciones con que se puso: con
 * el prefijo __Host-, el navegador ignora el borrado si no dice Secure (y la
 * sesión quedaba abierta).
 */
const borrar = (cookies: AstroCookies): void => cookies.delete(COOKIE, OPCIONES);
/** Los tokens que da Supabase: 64 caracteres hexadecimales. */
const TOKEN = /^[0-9a-f]{64}$/;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export type ErrorAcceso = "incorrecta" | "espera" | "servicio";

/** Lo que muestra la página: el panel del cliente o el formulario para entrar. */
/** `muestra`: con la contraseña de muestra (datos inventados). */
export type Estado =
  | { tipo: "panel"; cliente: string; proyectos: Proyecto[]; muestra?: boolean }
  | { tipo: "entrar"; error?: ErrorAcceso };

/** La página de un proyecto: el proyecto, que no es suyo (o no existe) o que no se pudo cargar. */
export type EstadoProyecto =
  | { tipo: "proyecto"; cliente: string; proyecto: Detalle; muestra?: boolean }
  | { tipo: "no-esta" }
  | { tipo: "servicio" };

type Entrada = { ok: true; token: string; cliente: string; vence: string } | { ok: false; motivo: "incorrecta" | "espera" };

export async function rpc<T>(funcion: string, args: Record<string, unknown>): Promise<T> {
  if (!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY) throw new Error("Faltan SUPABASE_URL o SUPABASE_PUBLISHABLE_KEY");
  const respuesta = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${funcion}`, {
    method: "POST",
    headers: {
      apikey: SUPABASE_PUBLISHABLE_KEY,
      Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(args),
    signal: AbortSignal.timeout(8000),
  });
  if (!respuesta.ok) throw new Error(`Supabase (${funcion}) respondió ${respuesta.status}: ${await respuesta.text()}`);
  const texto = await respuesta.text();
  return (texto ? JSON.parse(texto) : null) as T;
}

/** La IP de quien entra: Supabase cuenta los intentos fallidos de cada una. */
function ipDe(Astro: AstroGlobal): string {
  try {
    return Astro.clientAddress;
  } catch {
    return "";
  }
}

/** El token de la sesión del cliente, si la cookie tiene uno que parezca. */
export function tokenDe(cookies: AstroCookies): string | null {
  const token = cookies.get(COOKIE)?.value;
  if (!token) return null;
  if (!TOKEN.test(token)) {
    borrar(cookies);
    return null;
  }
  return token;
}

/** Para todas las páginas de los clientes: sin caché, sin buscadores, sin marcos. */
function cabeceras(response: AstroGlobal["response"]): void {
  response.headers.set("Cache-Control", "no-store");
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("Referrer-Policy", "same-origin");
}

/**
 * Lo que hace la página de Monitor o de Guardia antes de mostrarse. Con un
 * formulario (POST): entra con la contraseña o sale. Si sale bien, devuelve
 * una redirección a la misma página (así recargar no lo manda de nuevo); si
 * no, el formulario con el error. Sin formulario: el panel si la sesión
 * vale, el formulario si no.
 */
export async function abrir(Astro: AstroGlobal): Promise<Estado | Response> {
  cabeceras(Astro.response);
  if (Astro.request.method === "POST") return formulario(Astro);

  const { cookies, response } = Astro;
  const token = tokenDe(cookies);
  if (!token) return { tipo: "entrar" };
  if (esMuestra(token)) return { tipo: "panel", ...panelMuestra(), muestra: true };
  try {
    const panel = await rpc<{ cliente: string; proyectos: Proyecto[] } | null>("client_access_panel", { p_token: token });
    if (!panel) {
      borrar(cookies);
      return { tipo: "entrar" };
    }
    return { tipo: "panel", cliente: panel.cliente, proyectos: panel.proyectos ?? [] };
  } catch (e) {
    console.error("No se pudo revisar la sesión:", e);
    response.status = 503;
    return { tipo: "entrar", error: "servicio" };
  }
}

/**
 * La página de un proyecto de Monitor (/monitor/<id>/). Sin sesión, a
 * Monitor, que pide la contraseña. Con sesión, el proyecto si es del
 * cliente; si no, "no está" (sin decir si existe). Cerrar sesión desde el
 * menú también llega acá (POST).
 */
export async function abrirProyecto(Astro: AstroGlobal, id: string | undefined): Promise<EstadoProyecto | Response> {
  cabeceras(Astro.response);
  const { cookies, response } = Astro;
  const monitor = SISTEMAS.find((s) => s.id === "monitor")!.href[idiomaDe(Astro.url)];

  if (Astro.request.method === "POST") {
    const resultado = await formulario(Astro);
    return resultado instanceof Response ? resultado : Astro.redirect(monitor, 303);
  }

  const token = tokenDe(cookies);
  if (!token) return Astro.redirect(monitor);
  if (!id || !UUID.test(id)) {
    response.status = 404;
    return { tipo: "no-esta" };
  }
  if (esMuestra(token)) {
    const proyecto = proyectoMuestra(id);
    if (proyecto) return { tipo: "proyecto", cliente: panelMuestra().cliente, proyecto, muestra: true };
    response.status = 404;
    return { tipo: "no-esta" };
  }
  try {
    const datos = await rpc<{ cliente: string; proyecto: Detalle | null } | null>("client_access_project", {
      p_token: token,
      p_project: id.toLowerCase(),
    });
    if (!datos) {
      borrar(cookies);
      return Astro.redirect(monitor);
    }
    if (!datos.proyecto) {
      response.status = 404;
      return { tipo: "no-esta" };
    }
    return { tipo: "proyecto", cliente: datos.cliente, proyecto: datos.proyecto };
  } catch (e) {
    console.error("No se pudo cargar el proyecto:", e);
    response.status = 503;
    return { tipo: "servicio" };
  }
}

/** Los formularios de las páginas de los clientes: entrar con la contraseña o salir. */
async function formulario(Astro: AstroGlobal): Promise<Estado | Response> {
  const { request, cookies, url, response } = Astro;
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return Astro.redirect(url.pathname, 303);
  }

  if (form.get("accion") === "salir") {
    const token = cookies.get(COOKIE)?.value;
    if (token && TOKEN.test(token) && !esMuestra(token)) {
      await rpc("client_access_logout", { p_token: token }).catch((e) => console.error("No se cerró la sesión en Supabase:", e));
    }
    borrar(cookies);
    return Astro.redirect(url.pathname, 303);
  }

  const clave = form.get("clave");
  if (typeof clave !== "string" || !clave.trim()) {
    response.status = 400;
    return { tipo: "entrar", error: "incorrecta" };
  }
  // La de muestra: una sesión de 12 horas que no pasa por Supabase.
  if (await esClaveMuestra(clave.slice(0, 200))) {
    cookies.set(COOKIE, MUESTRA_TOKEN, {
      ...OPCIONES,
      expires: new Date(Date.now() + 12 * 60 * 60 * 1000),
    });
    return Astro.redirect(url.pathname, 303);
  }
  try {
    const entrada = await rpc<Entrada>("client_access_login", { p_password: clave.slice(0, 200), p_ip: ipDe(Astro) });
    if (!entrada.ok) {
      response.status = entrada.motivo === "espera" ? 429 : 401;
      return { tipo: "entrar", error: entrada.motivo };
    }
    cookies.set(COOKIE, entrada.token, {
      ...OPCIONES,
      expires: new Date(entrada.vence),
    });
    return Astro.redirect(url.pathname, 303);
  } catch (e) {
    console.error("No se pudo revisar la contraseña:", e);
    response.status = 503;
    return { tipo: "entrar", error: "servicio" };
  }
}
