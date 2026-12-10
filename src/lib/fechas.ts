// Fechas para el formulario de contacto, en cada idioma de la web. Los
// nombres van escritos a mano (sin Intl): así salen iguales en el build y en
// cualquier navegador. Las fechas son siempre a medianoche, para compararlas
// sin hora.
import type { Idioma, Textos } from "./idioma";

export const MESES: Textos<string[]> = {
  es: [
    "enero",
    "febrero",
    "marzo",
    "abril",
    "mayo",
    "junio",
    "julio",
    "agosto",
    "septiembre",
    "octubre",
    "noviembre",
    "diciembre",
  ],
  en: [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ],
  pt: [
    "janeiro",
    "fevereiro",
    "março",
    "abril",
    "maio",
    "junho",
    "julho",
    "agosto",
    "setembro",
    "outubro",
    "novembro",
    "dezembro",
  ],
};

/** De domingo a sábado (como Date.getDay()). */
export const DIAS: Textos<string[]> = {
  es: ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"],
  en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  pt: ["domingo", "segunda-feira", "terça-feira", "quarta-feira", "quinta-feira", "sexta-feira", "sábado"],
};

/** Encabezado del calendario: de lunes a domingo. */
export const SEMANA: Textos<string[]> = {
  es: ["lu", "ma", "mi", "ju", "vi", "sá", "do"],
  en: ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"],
  pt: ["seg", "ter", "qua", "qui", "sex", "sáb", "dom"],
};

export const hoy = (): Date => {
  const d = new Date();
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
};

export const diasDelMes = (y: number, m: number): number => new Date(y, m + 1, 0).getDate();

export const sumarDias = (d: Date, n: number): Date =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

/** n meses después; si ese mes es más corto, su último día (31 ene + 1 → 28 feb). */
export const sumarMeses = (d: Date, n: number): Date => {
  const mes = new Date(d.getFullYear(), d.getMonth() + n, 1);
  const y = mes.getFullYear();
  const m = mes.getMonth();
  return new Date(y, m, Math.min(d.getDate(), diasDelMes(y, m)));
};

/** "9 feb 2027", "Feb 9, 2027", "9 fev 2027" */
export const fechaCorta = (d: Date, idioma: Idioma): string => {
  const mes = MESES[idioma][d.getMonth()].slice(0, 3);
  return idioma === "en"
    ? `${mes} ${d.getDate()}, ${d.getFullYear()}`
    : `${d.getDate()} ${mes} ${d.getFullYear()}`;
};

/** "9 de febrero de 2027", "February 9, 2027", "9 de fevereiro de 2027" */
export const fechaLarga = (d: Date, idioma: Idioma): string => {
  const mes = MESES[idioma][d.getMonth()];
  return idioma === "en"
    ? `${mes} ${d.getDate()}, ${d.getFullYear()}`
    : `${d.getDate()} de ${mes} de ${d.getFullYear()}`;
};

/** "martes 9 de febrero de 2027", "Tuesday, February 9, 2027", "terça-feira, 9 de fevereiro de 2027" */
export const fechaConDia = (d: Date, idioma: Idioma): string =>
  `${DIAS[idioma][d.getDay()]}${idioma === "es" ? "" : ","} ${fechaLarga(d, idioma)}`;

/** "2027-02-09" */
export const aISO = (d: Date): string =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export const deISO = (iso: string): Date => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
};
