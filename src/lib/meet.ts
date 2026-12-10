// "Agendar meet" (menú de arriba y pie de página): lleva a la página para
// reservar una videollamada (src/pages/meet.astro), en el idioma de la
// página.
import type { Textos } from "./idioma";

export const MEET_LABEL: Textos = { es: "Agendar meet", en: "Book a Meet", pt: "Agendar meet" };
/** La página de cada idioma. */
export const MEET_HREF: Textos = { es: "/meet/", en: "/en/meet/", pt: "/pt/meet/" };

// El logo de Google Meet (la cámara con la esquina cortada y la ventana), de
// un solo color como los otros íconos y con aire alrededor, para que se vea
// del mismo tamaño que ellos. Va con fill-rule="evenodd" (la ventana es hueca).
export const MEET_VIEWBOX = "-8 -15.75 103.5 103.5";
export const MEET_LOGO =
  "M20.5 0h43a6 6 0 0 1 6 6v13.42l13.1-10.74c1.965-1.605 4.91-.215 4.91 2.32v50.5c0 2.505-2.88 3.91-4.85 2.37L69.5 53.08V66a6 6 0 0 1-6 6H6a6 6 0 0 1-6-6V20.5Z" +
  "M20.5 20.5v31h29v-31Z";
