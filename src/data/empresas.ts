// Logos del carrusel de la portada: empresas con las que trabajé. Los SVG
// están en public/empresas/, en el gris del texto de la web (#a3a3a0), y salen
// de logos-empresas/svg/gris/.
export interface Empresa {
  name: string;
  /** Archivo dentro de public/empresas/. */
  file: string;
  /** Ancho y alto del viewBox del SVG: dan la proporción del logo. */
  w: number;
  h: number;
  /**
   * Alto del logo, en veces el alto de base. 1 es un logo apaisado común
   * (unas 5 veces más ancho que alto). Los más cuadrados van más altos, y los
   * de trazo más grueso o más fino, un poco más bajos o más altos: así todos
   * se ven del mismo tamaño.
   */
  k: number;
}

// En este orden pasan por el carrusel: los dos cuadrados (Glipsa y Surus)
// quedan separados.
export const EMPRESAS: Empresa[] = [
  { name: "Chronos", file: "chronos.svg", w: 747.3, h: 160.2, k: 1.08 },
  { name: "Glipsa", file: "glipsa.svg", w: 131.42, h: 81.58, k: 1.7 },
  { name: "Indioquímica", file: "indioquimica.svg", w: 1636.65, h: 330.41, k: 1 },
  { name: "Bonell", file: "bonell.svg", w: 359.51, h: 67.44, k: 0.9 },
  { name: "Loginet", file: "loginet.svg", w: 558.1, h: 154.82, k: 1.08 },
  { name: "Izrastzoff", file: "izrastzoff.svg", w: 209.13, h: 40.66, k: 0.95 },
  { name: "Surus", file: "surus.svg", w: 212.16, h: 160.02, k: 1.55 },
  { name: "Gestlogística", file: "gestlogistica.svg", w: 902.14, h: 175.55, k: 1 },
  { name: "Guest Incoming", file: "guest-incoming.svg", w: 1267.22, h: 366.88, k: 1.05 },
  { name: "Intelogsa", file: "intelogsa.svg", w: 396.96, h: 76.75, k: 0.96 },
];
