// Mis apps: se usan en los íconos de arriba del título y en la lista estilo
// App Store de abajo de la portada.
export interface App {
  name: string;
  icon: string;
  /** Una línea corta, como el subtítulo del App Store. */
  subtitle: string;
  /** Web de la app (botón "Visitar"). Sin link si todavía no salió. */
  href?: string;
  /** true mientras está en desarrollo: "Próximamente" y capturas tapadas. */
  comingSoon?: boolean;
  /** Tres capturas del App Store (archivos en public/apps/shots). */
  shots: string[];
  /** Colores del ícono: fondo de las capturas tapadas mientras no hay reales. */
  colors: [string, string];
}

export const APPS = {
  date: {
    name: "Date",
    icon: "/apps/pinguinos.svg",
    subtitle: "Calendario compartido en pareja",
    comingSoon: true,
    shots: [],
    colors: ["#f8bbce", "#aed8f5"],
  },
  onesec: {
    name: "OneSec",
    icon: "/apps/onesec.svg",
    subtitle: "Alarma que bloquea tus apps",
    href: "https://unsegundo-web.vercel.app/es",
    shots: ["/apps/shots/onesec-1.webp", "/apps/shots/onesec-2.webp", "/apps/shots/onesec-3.webp"],
    colors: ["#985e3f", "#fee6ce"],
  },
  cocoroco: {
    name: "Cocorocó",
    icon: "/apps/cocorico.svg",
    subtitle: "Alarma que se apaga con un reto",
    href: "https://coco-web-omega.vercel.app/es",
    shots: [
      "/apps/shots/cocoroco-1.webp",
      "/apps/shots/cocoroco-2.webp",
      "/apps/shots/cocoroco-3.webp",
    ],
    colors: ["#c2571f", "#f6d9a8"],
  },
} satisfies Record<string, App>;
