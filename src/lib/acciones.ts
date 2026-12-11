// Lo que el cliente hace desde la página de un proyecto de Monitor
// (src/components/AccionesProyecto.astro): dejar un testimonio, dejarnos una
// nota o agendar un meet sobre el proyecto. Las rutas están en
// src/pages/api/acceso/ (testimonio.ts, nota.ts y meet.ts) y guardan con
// las funciones client_access_* de admin/supabase/admin.sql, que revisan
// con el token de la sesión (la cookie) que el proyecto sea de ese cliente.
// Todo queda enlazado al proyecto y se ve en su ficha del admin.
// En modo muestra (src/lib/muestra.ts) hacen como que guardan: no se guarda
// nada.
import type { AstroCookies } from "astro";
import { tokenDe } from "./acceso";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Respuesta en JSON, sin caché ni buscadores. */
export const responder = (cuerpo: unknown, status = 200): Response =>
  new Response(JSON.stringify(cuerpo), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });

/** Un texto del pedido, sin espacios de más y con un largo máximo. */
export const texto = (valor: unknown, largo: number): string =>
  typeof valor === "string" ? valor.trim().slice(0, largo) : "";

/** El id de un proyecto, si parece uno. */
export const proyectoDe = (valor: unknown): string | null =>
  typeof valor === "string" && UUID.test(valor) ? valor.toLowerCase() : null;

/** El token de la sesión; si no hay, la respuesta para devolver (401). */
export const sesion = (cookies: AstroCookies): { token: string } | { error: Response } => {
  const token = tokenDe(cookies);
  return token ? { token } : { error: responder({ error: "sesion" }, 401) };
};

/** Modo muestra: espera un poco (como si guardara) y dice que salió bien. */
export const comoSiGuardara = async (cuerpo: unknown = { ok: true }): Promise<Response> => {
  await new Promise((listo) => setTimeout(listo, 600));
  return responder(cuerpo);
};

/** El cuerpo del pedido en JSON, o null. */
export const leer = async (request: Request): Promise<Record<string, unknown> | null> => {
  const datos = (await request.json().catch(() => null)) as unknown;
  return datos && typeof datos === "object" && !Array.isArray(datos) ? (datos as Record<string, unknown>) : null;
};
