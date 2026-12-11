// Los proyectos del cliente en Monitor: lo que manda Supabase (las funciones
// client_access_panel y client_access_project de admin/supabase/admin.sql) y
// lo que se calcula con eso: cuántos días faltan, si hay atraso, cuánto va.
// Las etapas son las del admin (admin/src/lib/client-fields.ts), con sus
// mismos colores.
import type { Textos } from "./idioma";

export type Etapa = "inicio" | "desarrollo" | "revision" | "entregado" | "mantenimiento" | "pausa" | "cancelado";

/** Un proyecto en la lista de Monitor. Las fechas, "2027-01-15" o null. */
export interface Proyecto {
  id: string;
  nombre: string;
  etapa: Etapa;
  inicio: string | null;
  /** La fecha de entrega (la límite). */
  entrega: string | null;
  /** Cuántas tareas tiene el checklist y cuántas están hechas. */
  tareas: number;
  hechas: number;
}

export interface Tarea {
  titulo: string;
  hecha: boolean;
  /** Cuándo se tachó (fecha y hora). */
  hecha_el: string | null;
}

export type TipoExtra = "mejora" | "error" | "cambio" | "nuevo" | "otro";
export type EstadoExtra = "pendiente" | "en_curso" | "hecho";

/** Lo que se suma al proyecto después (una mejora, un arreglo…), sin precio. */
export interface Extra {
  titulo: string;
  tipo: TipoExtra;
  estado: EstadoExtra;
  inicio: string | null;
  fin: string | null;
}

export interface Documento {
  id: number;
  nombre: string;
  /** En bytes. */
  tamano: number | null;
  tipo: string | null;
  subido: string;
}

export interface Pago {
  fecha: string;
  monto: number;
}

/** Un proyecto entero, en su página de Monitor. */
export interface Detalle {
  id: string;
  nombre: string;
  etapa: Etapa;
  inicio: string | null;
  entrega: string | null;
  /** El proyecto en vivo, para probarlo: dirección, usuario y contraseña. */
  url: string | null;
  usuario: string | null;
  clave: string | null;
  mantenimiento: boolean;
  mantenimiento_desde: string | null;
  /** Lo que paga por mes de mantenimiento, si lo tiene. */
  mantenimiento_usd: number | null;
  actualizado: string;
  /** El precio del proyecto (null: a definir) y lo que suman sus extras. */
  precio: number | null;
  extras_usd: number;
  /** Los pagos del proyecto (no los del mantenimiento), del primero al último. */
  pagos: Pago[];
  tareas: Tarea[];
  extras: Extra[];
  documentos: Documento[];
}

export const ETAPAS: Textos<Record<Etapa, string>> = {
  es: {
    inicio: "Inicio",
    desarrollo: "En desarrollo",
    revision: "En revisión",
    entregado: "Entregado",
    mantenimiento: "En mantenimiento",
    pausa: "En pausa",
    cancelado: "Cancelado",
  },
  en: {
    inicio: "Kickoff",
    desarrollo: "In development",
    revision: "In review",
    entregado: "Delivered",
    mantenimiento: "In maintenance",
    pausa: "Paused",
    cancelado: "Cancelled",
  },
  pt: {
    inicio: "Início",
    desarrollo: "Em desenvolvimento",
    revision: "Em revisão",
    entregado: "Entregue",
    mantenimiento: "Em manutenção",
    pausa: "Pausado",
    cancelado: "Cancelado",
  },
};

/** El color de cada etapa, el mismo que en el admin. */
export const COLOR: Record<Etapa, string> = {
  inicio: "#a17fd6",
  desarrollo: "#6f8fe6",
  revision: "#e5b33b",
  entregado: "#3f9e66",
  mantenimiento: "#2a9d9a",
  pausa: "#a3a3a0",
  cancelado: "#d9756a",
};

/** Las que ya terminaron (con mantenimiento o sin): van en "Anteriores". */
export const TERMINADAS: Etapa[] = ["entregado", "mantenimiento", "cancelado"];

/** Las que corren contra la fecha de entrega (en pausa, el reloj se para). */
export const CORRIENDO: Etapa[] = ["inicio", "desarrollo", "revision"];

/** Los pasos de un proyecto, en orden (el último incluye el mantenimiento). */
export const PASOS: Etapa[] = ["inicio", "desarrollo", "revision", "entregado"];

/** Hoy en Argentina, "2026-12-11": las fechas del admin son de allá. */
export const hoyEnArgentina = (): string =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "America/Argentina/Buenos_Aires" }).format(new Date());

const enDias = (iso: string): number => {
  const [y, m, d] = iso.slice(0, 10).split("-").map(Number);
  return Date.UTC(y, m - 1, d) / 86_400_000;
};

/** Días de hoy a esa fecha: negativo si ya pasó. */
export const diasHasta = (iso: string, hoy: string): number => enDias(iso) - enDias(hoy);

/** Días de atraso de la entrega; 0 si no hay. */
export const atraso = (p: { etapa: Etapa; entrega: string | null }, hoy: string): number =>
  p.entrega && CORRIENDO.includes(p.etapa) ? Math.max(0, -diasHasta(p.entrega, hoy)) : 0;

/** Cuánto va del checklist, de 0 a 100. */
export const porcentaje = (hechas: number, total: number): number => (total ? Math.round((hechas / total) * 100) : 0);

/** Cuánto falta para la entrega, o cuánto atraso hay, en cada idioma. */
export const PLAZO: Textos<{ hoy: string; falta: (n: number) => string; atraso: (n: number) => string }> = {
  es: {
    hoy: "Se entrega hoy",
    falta: (n) => (n === 1 ? "Falta 1 día" : `Faltan ${n} días`),
    atraso: (n) => (n === 1 ? "1 día de atraso" : `${n} días de atraso`),
  },
  en: {
    hoy: "Due today",
    falta: (n) => (n === 1 ? "1 day left" : `${n} days left`),
    atraso: (n) => (n === 1 ? "1 day late" : `${n} days late`),
  },
  pt: {
    hoy: "Entrega hoje",
    falta: (n) => (n === 1 ? "Falta 1 dia" : `Faltam ${n} dias`),
    atraso: (n) => (n === 1 ? "1 dia de atraso" : `${n} dias de atraso`),
  },
};

/**
 * El plazo de un proyecto que corre contra la entrega: cuántos días faltan
 * o cuántos de atraso. null si no corre (terminado, en pausa o sin fecha).
 */
export const plazo = (
  p: { etapa: Etapa; entrega: string | null },
  hoy: string,
): { dias: number; atrasado: boolean } | null => {
  if (!p.entrega || !CORRIENDO.includes(p.etapa)) return null;
  const dias = diasHasta(p.entrega, hoy);
  return { dias: Math.abs(dias), atrasado: dias < 0 };
};

export const textoPlazo = (pl: { dias: number; atrasado: boolean }, idioma: keyof typeof PLAZO): string =>
  pl.atrasado ? PLAZO[idioma].atraso(pl.dias) : pl.dias === 0 ? PLAZO[idioma].hoy : PLAZO[idioma].falta(pl.dias);

/** El día en Argentina de una fecha con hora (de Supabase), "2026-12-03". */
export const diaEnArgentina = (fechaHora: string): string =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "America/Argentina/Buenos_Aires" }).format(new Date(fechaHora));
