// Abre un documento de un proyecto de Monitor (los links de
// src/components/ProyectoMonitor.astro). Los archivos están en un bucket
// privado de Supabase y el enlace firmado lo arma el admin, que tiene la
// clave secreta (admin/src/app/api/acceso/documento/route.ts): le mandamos,
// de servidor a servidor, el token de la sesión del cliente y el documento;
// él revisa que la sesión valga y que el documento sea de ese cliente, y
// devuelve un enlace que dura un minuto. Acá solo se redirige a ese enlace.
// En modo muestra, el documento sale de acá mismo (src/lib/muestra.ts).
import type { APIRoute } from "astro";
import { ADMIN_URL } from "astro:env/server";
import { tokenDe } from "../../../../lib/acceso";
import { archivoMuestra, esMuestra } from "../../../../lib/muestra";

export const prerender = false;

const CABECERAS = {
  "Cache-Control": "no-store",
  "X-Robots-Tag": "noindex, nofollow",
  "Referrer-Policy": "no-referrer",
};

const texto = (mensaje: string, status: number) =>
  new Response(mensaje, { status, headers: { ...CABECERAS, "Content-Type": "text/plain; charset=utf-8" } });

export const GET: APIRoute = async ({ params, cookies }) => {
  const token = tokenDe(cookies);
  if (!token) return texto("Entrá a Monitor para ver este documento.", 401);
  const id = Number(params.id);
  if (!Number.isSafeInteger(id) || id <= 0) return texto("No encontramos ese documento.", 404);

  if (esMuestra(token)) {
    const archivo = archivoMuestra(id);
    if (!archivo) return texto("No encontramos ese documento.", 404);
    const tipo = archivo.tipo.startsWith("text/") ? `${archivo.tipo}; charset=utf-8` : archivo.tipo;
    return new Response(archivo.contenido, {
      headers: {
        ...CABECERAS,
        "Content-Type": tipo,
        "Content-Disposition": `inline; filename*=UTF-8''${encodeURIComponent(archivo.nombre)}`,
        // Que el SVG no corra nada si se abre suelto.
        "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; img-src data:",
      },
    });
  }

  try {
    const respuesta = await fetch(new URL("/api/acceso/documento", ADMIN_URL), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token, documento: id }),
      signal: AbortSignal.timeout(8000),
    });
    if (respuesta.status === 404) return texto("No encontramos ese documento.", 404);
    if (!respuesta.ok) throw new Error(`El admin respondió ${respuesta.status}`);
    const { url } = (await respuesta.json()) as { url?: string };
    if (!url || !/^https:\/\//.test(url)) throw new Error("El admin no mandó el enlace");
    return new Response(null, { status: 302, headers: { ...CABECERAS, Location: url } });
  } catch (e) {
    console.error("No se pudo abrir el documento:", e);
    return texto("No pudimos abrir el documento. Probá de nuevo en un rato.", 503);
  }
};
