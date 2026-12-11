// Guarda el testimonio de un cliente sobre uno de sus proyectos (de 1 a 5
// estrellas y un texto). Ver src/lib/acciones.ts.
import type { APIRoute } from "astro";
import { rpc } from "../../../lib/acceso";
import { comoSiGuardara, leer, proyectoDe, responder, sesion, texto } from "../../../lib/acciones";
import { esMuestra } from "../../../lib/muestra";

export const prerender = false;

export const POST: APIRoute = async ({ request, cookies }) => {
  const s = sesion(cookies);
  if ("error" in s) return s.error;
  const datos = await leer(request);
  const proyecto = proyectoDe(datos?.proyecto);
  const estrellas = Number(datos?.estrellas);
  const cuerpo = texto(datos?.texto, 2000);
  if (!proyecto || !Number.isInteger(estrellas) || estrellas < 1 || estrellas > 5 || !cuerpo) {
    return responder({ error: "datos" }, 400);
  }
  if (esMuestra(s.token)) return comoSiGuardara();
  try {
    const ok = await rpc<boolean>("client_access_testimonial", {
      p_token: s.token,
      p_project: proyecto,
      p_rating: estrellas,
      p_body: cuerpo,
    });
    return ok ? responder({ ok: true }) : responder({ error: "no-guardado" }, 403);
  } catch (e) {
    console.error("No se guardó el testimonio:", e);
    return responder({ error: "servicio" }, 503);
  }
};
