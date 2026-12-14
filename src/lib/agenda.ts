// Agenda de meets: qué horarios ofrece la página "Agendar meet"
// (src/pages/meet.astro). Corre solo en el servidor (src/pages/api/meet.ts):
// el navegador recibe la lista ya filtrada y nunca ve lo que se esconde.
//
// Las reglas:
// - De lunes a viernes, de 9 a 19 en Buenos Aires (ZONA). El meet dura una
//   hora (DURACION) y empieza a la hora en punto: el último, a las 18.
// - Lo ocupado en el Google Calendar no se ofrece, y entre cualquier cosa
//   del calendario y un meet quedan 2 horas libres (DESCANSO), antes y
//   después.
// - Con al menos 3 horas de anticipación y hasta 3 semanas adelante.
// - Demanda: además, se esconde una parte de los horarios libres, para que
//   la agenda se vea con movimiento. Lo escondido sale de una fórmula fija
//   (el día y la hora mezclados con SAL), no del azar: al recargar, se ve
//   exactamente lo mismo. Cada día esconde entre ~45 y ~70% de sus
//   horarios, y nunca muestra más de 5 (MAX_POR_DIA); cuanto más cerca
//   está, más esconde (como si se fuera llenando: hoy y mañana queda uno o
//   dos). La fórmula solo esconde más a medida que el día se acerca: un
//   horario escondido no vuelve a aparecer (salvo por lo que sigue).
// - Pero ningún día hábil queda sin horarios: si la fórmula los esconde
//   todos, se ve el de número más alto (el último que habría escondido), y
//   si el descanso con el calendario no deja ninguno, el mejor que no pise
//   nada del calendario, aunque quede pegado. Un día hábil queda vacío solo
//   si ya no tiene horas con la anticipación (hoy, a la tarde) o si el
//   calendario no tiene ni una hora libre entre las 9 y las 19.
export const ZONA = "America/Argentina/Buenos_Aires";
/** Minutos que dura un meet. */
export const DURACION = 60;
const HORA_DESDE = 9;
/** A esta hora termina el último. */
const HORA_HASTA = 19;
/** Minutos libres entre lo que haya en el calendario y un meet. */
const DESCANSO = 120;
/** Minutos de anticipación como mínimo. */
const ANTICIPACION = 3 * 60;
/** Cuántos días se ofrecen, contando hoy. */
const DIAS_ADELANTE = 21;

// Demanda. Cambiar SAL da otra mezcla (y mueve todo lo escondido).
const SAL = "ublyo-agenda-1";
/** Los horarios que muestra un día, como mucho (la agenda guarda lugar para
 *  todos: src/components/Agenda.astro). */
export const MAX_POR_DIA = 5;

const MINUTO = 60_000;
const DIA = 24 * 60 * MINUTO;

/** Las horas en que puede empezar un meet: 9, 10… 18. */
const HORAS: number[] = [];
for (let hora = HORA_DESDE; hora * 60 + DURACION <= HORA_HASTA * 60; hora++) HORAS.push(hora);

/** Un tramo ocupado del calendario (instantes en ms). */
export type Bloque = { desde: number; hasta: number };

// --- Husos horarios, sin librerías -----------------------------------------
// Las fechas de ZONA se cuentan como medianoches en UTC: así sumar días y
// ver qué día de la semana es no depende del huso del servidor.

const RELOJ = new Intl.DateTimeFormat("en-US", {
  timeZone: ZONA,
  hourCycle: "h23",
  year: "numeric",
  month: "numeric",
  day: "numeric",
  hour: "numeric",
  minute: "numeric",
  second: "numeric",
});

/** Lo que marca el reloj de ZONA en ese instante, escrito como UTC (ms). */
const enReloj = (t: number): number => {
  const p: Record<string, number> = {};
  for (const { type, value } of RELOJ.formatToParts(t)) p[type] = Number(value);
  return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
};

/** El instante en que el reloj de ZONA marca ese día (una medianoche UTC) a
 * esa hora. La segunda vuelta corrige si ese día cambia la hora. */
const aInstante = (dia: number, hora: number): number => {
  const reloj = dia + hora * 60 * MINUTO;
  const t = reloj - (enReloj(reloj) - reloj);
  return reloj - (enReloj(t) - t);
};

/** Hoy en ZONA, como medianoche UTC. */
const hoyEnZona = (ahora: number): number => {
  const reloj = enReloj(ahora);
  return reloj - (reloj % DIA);
};

const aFecha = (dia: number): string => new Date(dia).toISOString().slice(0, 10);

// --- Demanda ----------------------------------------------------------------

/** Un número entre 0 y 1 que sale siempre igual para el mismo texto (FNV-1a
 * con una mezcla final, para que textos parecidos den números lejanos). */
const mezcla = (texto: string): number => {
  let h = 0x811c9dc5;
  for (let i = 0; i < texto.length; i++) h = Math.imul(h ^ texto.charCodeAt(i), 0x01000193);
  h = Math.imul(h ^ (h >>> 16), 0x85ebca6b);
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};

/** El número de cada horario: se ve si llega al umbral de su día. */
const valor = (fecha: string, hora: number): number => mezcla(`${SAL}|${fecha}|${hora}`);

/** Desde qué valor se ve un horario de ese día. `habiles`: los días hábiles
 * que faltan (hoy, 0). Depende solo del día y de cuánto falta, no de lo
 * ocupado: lo que se reserva de verdad no destapa otro horario (salvo si era
 * el único que le quedaba al día: ver horariosLibres). */
const umbralDe = (fecha: string, habiles: number): number => {
  const base = 0.45 + 0.25 * mezcla(`${SAL}|dia|${fecha}`);
  const cerca = 0.4 * Math.max(0, 1 - habiles / 5);
  // El tope: solo pueden verse los MAX_POR_DIA de valor más alto.
  const tope = HORAS.map((hora) => valor(fecha, hora)).sort((a, b) => b - a)[MAX_POR_DIA - 1] ?? 0;
  return Math.max(Math.min(0.9, base + cerca), tope);
};

// --- Lo que se ofrece ---------------------------------------------------------

/** Desde y hasta cuándo mirar lo ocupado del calendario. */
export const ventana = (ahora: number): [number, number] => [ahora, ahora + (DIAS_ADELANTE + 1) * DIA];

/** El último día que se ofrece ("2027-01-05"), en ZONA. */
export const ultimoDia = (ahora: number): string => aFecha(hoyEnZona(ahora) + (DIAS_ADELANTE - 1) * DIA);

/** Si un meet que empieza ahí deja ese descanso (en minutos) con todo lo
 * ocupado. Con 0, solo que no pise nada. */
const libre = (inicio: number, ocupado: Bloque[], descanso = DESCANSO): boolean => {
  const desde = inicio - descanso * MINUTO;
  const hasta = inicio + (DURACION + descanso) * MINUTO;
  return ocupado.every((b) => b.hasta <= desde || b.desde >= hasta);
};

/** Los horarios que se ofrecen (inicios, en ms y en orden). */
export const horariosLibres = (ocupado: Bloque[], ahora: number): number[] => {
  const hoy = hoyEnZona(ahora);
  const primero = ahora + ANTICIPACION * MINUTO;
  const horarios: number[] = [];
  let habiles = 0;
  for (let i = 0; i < DIAS_ADELANTE; i++) {
    const dia = hoy + i * DIA;
    const semana = new Date(dia).getUTCDay();
    if (semana === 0 || semana === 6) continue;
    if (i > 0) habiles++;
    const fecha = aFecha(dia);
    const umbral = umbralDe(fecha, habiles);
    // Las horas del día que todavía llegan con la anticipación.
    const horas = HORAS.map((hora) => ({ inicio: aInstante(dia, hora), valor: valor(fecha, hora) })).filter(
      (h) => h.inicio >= primero,
    );
    const libres = horas.filter((h) => libre(h.inicio, ocupado));
    const visibles = libres.filter((h) => h.valor >= umbral);
    if (visibles.length) {
      horarios.push(...visibles.map((h) => h.inicio));
      continue;
    }
    // Ningún día hábil vacío: el de número más alto de los libres o, si el
    // descanso no deja ninguno, de los que no pisan nada del calendario.
    const reserva = libres.length ? libres : horas.filter((h) => libre(h.inicio, ocupado, 0));
    const [mejor] = [...reserva].sort((a, b) => b.valor - a.valor);
    if (mejor) horarios.push(mejor.inicio);
  }
  return horarios;
};
