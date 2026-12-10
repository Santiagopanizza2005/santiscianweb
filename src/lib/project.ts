// Botón "Iniciar proyecto" (portada, barra de arriba, menú y pie de página):
// baja al formulario de contacto, al final de la portada.
import type { Textos } from "./idioma";

export const PROJECT_LABEL: Textos = { es: "Iniciar proyecto", en: "Start a project", pt: "Iniciar projeto" };
export const PROJECT_HREF = "#contacto";

// Ícono: sobre relleno, con la "V" de la solapa calada (el calado va en
// sentido contrario al sobre: así queda hueco sin necesitar fill-rule).
export const PROJECT_ICON_VIEWBOX = "0 0 24 24";
export const PROJECT_ICON_PATH =
  "M4.5 4h15A2.5 2.5 0 0 1 22 6.5v11a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 2 17.5v-11A2.5 2.5 0 0 1 4.5 4Z" +
  "M6.05 7.17A1 1 0 0 0 4.95 8.83L12 13.5l7.05-4.67a1 1 0 0 0-1.1-1.66L12 11.1Z";
