// Nuestros sistemas propios, en el menú de arriba y en el pie de página.
// Cada uno es una página para los clientes, que entran con su contraseña de
// acceso (src/lib/acceso.ts): Monitor (cómo funciona su sistema) y Guardia
// (cómo avanza su proyecto).
// Íconos de trazo de Lucide (licencia ISC), para un <svg viewBox="0 0 24 24">
// sin relleno: las capas (los sistemas), una línea de pulso (Monitor, que
// sigue de cerca lo que hacemos) y un escudo (Guardia, que lo vigila).
import type { Textos } from "../lib/idioma";

export const SISTEMAS_LABEL: Textos = { es: "Sistemas", en: "Systems", pt: "Sistemas" };

export const CAPAS = [
  "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z",
  "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
  "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
];

export type SistemaId = "monitor" | "guardia";

export interface Sistema {
  id: SistemaId;
  nombre: string;
  /** Su página en cada idioma. */
  href: Textos;
  icono: string[];
}

export const SISTEMAS: Sistema[] = [
  {
    id: "monitor",
    nombre: "Monitor",
    href: { es: "/monitor/", en: "/en/monitor/", pt: "/pt/monitor/" },
    icono: [
      "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
    ],
  },
  {
    id: "guardia",
    nombre: "Guardia",
    href: { es: "/guardia/", en: "/en/guardia/", pt: "/pt/guardia/" },
    icono: [
      "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1Z",
    ],
  },
];
