// El modo muestra de Monitor y Guardia: para enseñarle a un cliente cómo se
// ven antes de tener los suyos. Se entra con la contraseña de muestra (acá
// solo está su hash) y se ve una empresa inventada con proyectos en todas
// las etapas: recién empezado, en desarrollo, atrasado, en revisión, en
// pausa, entregado y en mantenimiento, con su checklist, sus pagos, sus
// extras, el acceso de prueba y documentos que se abren de verdad (un PDF,
// una imagen y un texto que se arman acá). Todo dice "Muestra".
// No toca Supabase ni Google: la sesión es una cookie con un token fijo
// (MUESTRA_TOKEN), los datos salen de acá con las fechas corridas a hoy, y
// el testimonio, la nota y el meet hacen como que se guardan (no se guarda
// nada ni se manda ninguna invitación). Lo usan src/lib/acceso.ts, las rutas
// de src/pages/api/acceso/ y las páginas (que muestran el aviso).
import type { Textos } from "./idioma";
import { hoyEnArgentina, type Detalle, type Documento, type Proyecto, type Tarea } from "./proyectos";

/** SHA-256 de la contraseña de muestra. */
const HASH = "8d879b29f5535fdad90b0dc217611e0ebcfdb9081a22c1f2d93d96a2608d8a72";

/** El token de la cookie en modo muestra (64 hexadecimales, como los de Supabase). */
export const MUESTRA_TOKEN = "0".repeat(56) + "5e5a5e5a";

export const esMuestra = (token: string | null | undefined): boolean => token === MUESTRA_TOKEN;

/** Si es la contraseña de muestra. */
export async function esClaveMuestra(clave: string): Promise<boolean> {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(clave.trim()));
  const hex = Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, "0")).join("");
  return hex === HASH;
}

export const CLIENTE_MUESTRA = "Empresa de muestra";

/** Lo que dicen las páginas en modo muestra: la etiqueta y el aviso de arriba. */
export const TEXTOS_MUESTRA: Textos<{ etiqueta: string; aviso: string }> = {
  es: {
    etiqueta: "Muestra",
    aviso: "Estás viendo una muestra: los proyectos, los documentos y los pagos son de ejemplo, para que veas cómo funciona.",
  },
  en: {
    etiqueta: "Sample",
    aviso: "You're viewing a sample: the projects, documents and payments are examples, so you can see how it works.",
  },
  pt: {
    etiqueta: "Amostra",
    aviso: "Você está vendo uma amostra: os projetos, documentos e pagamentos são de exemplo, para ver como funciona.",
  },
};
/** A dónde "llega" la invitación de un meet de muestra. */
export const CORREO_MUESTRA = "cliente@empresa-muestra.com";

// Fechas -------------------------------------------------------------------

/** El día que cae n días después (o antes) de hoy en Argentina: "2026-12-03". */
const dia = (n: number): string => {
  const d = new Date(`${hoyEnArgentina()}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};
/** Fecha y hora, a media tarde de Argentina. */
const momento = (n: number): string => `${dia(n)}T18:30:00.000Z`;

// Documentos ---------------------------------------------------------------

type Archivo = { nombre: string; tipo: string; contenido: Uint8Array; subido: number };

const latin1 = (texto: string): Uint8Array => Uint8Array.from(texto, (c) => (c.charCodeAt(0) < 256 ? c.charCodeAt(0) : 63));
const utf8 = (texto: string): Uint8Array => new TextEncoder().encode(texto);

/** Un PDF de una página, armado a mano: un encabezado de color, el título y el texto. */
function pdf(titulo: string, subtitulo: string, parrafos: string[][]): Uint8Array {
  const esc = (t: string) => t.replace(/[\\()]/g, (c) => `\\${c}`);
  const lineas: string[] = [
    "0.533 0.655 0.949 rg 0 742 612 50 re f",
    "0.137 0.137 0.137 rg",
    `BT /F2 11 Tf 56 762 Td (${esc("UBLYO  ·  MUESTRA")}) Tj ET`,
    `BT /F2 24 Tf 56 690 Td (${esc(titulo)}) Tj ET`,
    "0.45 0.45 0.45 rg",
    `BT /F1 12 Tf 56 668 Td (${esc(subtitulo)}) Tj ET`,
    "0.137 0.137 0.137 rg",
  ];
  let y = 630;
  for (const parrafo of parrafos) {
    const [cabeza, ...resto] = parrafo;
    lineas.push(`BT /F2 13 Tf 56 ${y} Td (${esc(cabeza)}) Tj ET`);
    y -= 20;
    for (const linea of resto) {
      lineas.push(`BT /F1 11 Tf 56 ${y} Td (${esc(linea)}) Tj ET`);
      y -= 16;
    }
    y -= 14;
  }
  lineas.push("0.6 0.6 0.6 rg", `BT /F1 9 Tf 56 40 Td (${esc("Documento de muestra: los datos son de ejemplo.")}) Tj ET`);
  const contenido = lineas.join("\n");
  const objetos = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",
    `<< /Length ${latin1(contenido).length} >>\nstream\n${contenido}\nendstream`,
  ];
  let salida = "%PDF-1.4\n";
  const lugares: number[] = [];
  objetos.forEach((o, i) => {
    lugares.push(latin1(salida).length);
    salida += `${i + 1} 0 obj\n${o}\nendobj\n`;
  });
  const xref = latin1(salida).length;
  salida += `xref\n0 ${objetos.length + 1}\n0000000000 65535 f \n`;
  salida += lugares.map((n) => `${String(n).padStart(10, "0")} 00000 n \n`).join("");
  salida += `trailer\n<< /Size ${objetos.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return latin1(salida);
}

/** Una imagen (SVG): el flujo de un agente, en cajas. */
function flujo(titulo: string, pasos: string[]): Uint8Array {
  const ancho = 1200;
  const alto = 800;
  const caja = (x: number, y: number, texto: string, color: string) =>
    `<rect x="${x}" y="${y}" width="300" height="110" rx="26" fill="${color}"/>` +
    `<text x="${x + 150}" y="${y + 64}" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="30" font-weight="700" fill="#232323">${texto}</text>`;
  const colores = ["#ddf38a", "#88a7f2", "#ddf38a", "#88a7f2", "#ddf38a", "#88a7f2"];
  const lugares = [
    [120, 250],
    [450, 250],
    [780, 250],
    [780, 480],
    [450, 480],
    [120, 480],
  ];
  const flechas = [
    "M420 305h30",
    "M750 305h30",
    "M930 360v120",
    "M780 535h-30",
    "M450 535h-30",
  ];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${ancho} ${alto}" width="${ancho}" height="${alto}">
<rect width="${ancho}" height="${alto}" fill="#232323"/>
<text x="120" y="130" font-family="Inter, Arial, sans-serif" font-size="52" font-weight="800" fill="#f7f6f1">${titulo}</text>
<text x="120" y="185" font-family="Inter, Arial, sans-serif" font-size="28" fill="#a3a29d">Muestra · diagrama de ejemplo</text>
${pasos.map((p, i) => caja(lugares[i][0], lugares[i][1], p, colores[i])).join("\n")}
<g stroke="#f7f6f1" stroke-width="6" stroke-linecap="round" fill="none">${flechas.map((d) => `<path d="${d}"/>`).join("")}</g>
</svg>`;
  return utf8(svg);
}

const ARCHIVOS: Record<number, Archivo> = {
  901: {
    nombre: "Propuesta - Agente de voz.pdf",
    tipo: "application/pdf",
    subido: -21,
    contenido: pdf("Agente de voz para el teléfono", "Propuesta de desarrollo · Empresa de muestra", [
      ["Qué vamos a hacer", "Un agente que atiende el teléfono las 24 horas, responde dudas", "frecuentes, toma pedidos y pasa a una persona cuando hace falta."],
      ["Cómo lo hacemos", "1. Brief y guion de las llamadas.", "2. Diseño de la voz y de las respuestas.", "3. Integración con la central telefónica y el CRM.", "4. Pruebas con llamadas reales y ajustes."],
      ["Plazo y precio", "Seis semanas desde el anticipo.", "US$ 2.400, en dos pagos: 50 % al empezar y 50 % al entregar."],
    ]),
  },
  902: {
    nombre: "Flujo de la llamada.svg",
    tipo: "image/svg+xml",
    subido: -12,
    contenido: flujo("Flujo de la llamada", ["Atiende", "Entiende", "Responde", "Agenda", "Avisa", "Cierra"]),
  },
  903: {
    nombre: "Guion de bienvenida.txt",
    tipo: "text/plain",
    subido: -6,
    contenido: utf8(
      [
        "GUION DE BIENVENIDA (muestra)",
        "",
        "Agente: ¡Hola! Gracias por llamar a Empresa de muestra. Soy el asistente virtual.",
        "Agente: ¿En qué te puedo ayudar? Puedo darte precios, ver el estado de un pedido",
        "        o pasarte con alguien del equipo.",
        "",
        "Si pide un precio      -> lee la lista vigente y ofrece mandarla por WhatsApp.",
        "Si pide un pedido      -> pide el número y lo busca en el sistema.",
        "Si pide una persona    -> transfiere al interno 101 (de 9 a 18 h).",
        "Fuera de horario       -> toma el mensaje y avisa por correo al equipo.",
      ].join("\n"),
    ),
  },
  904: {
    nombre: "Manual de uso - Chatbot.pdf",
    tipo: "application/pdf",
    subido: -4,
    contenido: pdf("Chatbot de WhatsApp para ventas", "Manual de uso · Empresa de muestra", [
      ["Cómo entrar al panel", "Entrá con el usuario y la contraseña que te pasamos.", "Desde ahí ves las conversaciones y los pedidos del día."],
      ["Cómo cambiar las respuestas", "En Respuestas, editá el texto y tocá Guardar.", "El chatbot usa la versión nueva al instante."],
      ["Si algo no anda", "Escribinos desde Monitor con una nota en el proyecto."],
    ]),
  },
  905: {
    nombre: "Informe de entrega.pdf",
    tipo: "application/pdf",
    subido: -62,
    contenido: pdf("Asistente de soporte por correo", "Informe de entrega · Empresa de muestra", [
      ["Qué se entregó", "El asistente responde solo el 70 % de los correos de soporte", "y deriva el resto, ordenado por urgencia."],
      ["Resultados del primer mes", "Tiempo de respuesta: de 9 horas a 4 minutos.", "Correos resueltos sin intervención: 1.284."],
      ["Próximos pasos", "Sumar respuestas en portugués y un resumen semanal."],
    ]),
  },
  906: {
    nombre: "Pantallas del panel.svg",
    tipo: "image/svg+xml",
    subido: -30,
    contenido: flujo("Panel de métricas", ["Ventas", "Pedidos", "Stock", "Clientes", "Alertas", "Reporte"]),
  },
  907: {
    nombre: "Datos de prueba.csv",
    tipo: "text/csv",
    subido: -9,
    contenido: utf8(
      [
        "fecha,factura,cliente,monto_usd,estado",
        `${dia(-9)},A-0001,Cliente de muestra 1,1250.00,procesada`,
        `${dia(-9)},A-0002,Cliente de muestra 2,830.50,procesada`,
        `${dia(-8)},A-0003,Cliente de muestra 3,2100.00,revisar`,
        `${dia(-8)},A-0004,Cliente de muestra 4,460.00,procesada`,
      ].join("\n"),
    ),
  },
};

const documento = (id: number): Documento => {
  const a = ARCHIVOS[id];
  return { id, nombre: a.nombre, tamano: a.contenido.length, tipo: a.tipo, subido: momento(a.subido) };
};

/** Un documento de muestra, para abrirlo. */
export const archivoMuestra = (id: number): Archivo | null => ARCHIVOS[id] ?? null;

// Proyectos ----------------------------------------------------------------

/** Las tareas del checklist: las primeras `hechas`, tachadas en días anteriores. */
const tareas = (titulos: string[], hechas: number, desde: number): Tarea[] =>
  titulos.map((titulo, i) => ({
    titulo,
    hecha: i < hechas,
    hecha_el: i < hechas ? momento(desde + Math.round(((i + 1) * -desde) / Math.max(hechas + 1, 2))) : null,
  }));

const ID = (n: number) => `5e5a0000-0000-4000-8000-00000000000${n}`;

const base = {
  url: null,
  usuario: null,
  clave: null,
  mantenimiento: false,
  mantenimiento_desde: null,
  mantenimiento_usd: null,
  extras_usd: 0,
  extras: [],
  documentos: [],
} satisfies Partial<Detalle>;

function proyectos(): Detalle[] {
  return [
    {
      ...base,
      id: ID(1),
      nombre: "Agente de voz para el teléfono",
      etapa: "desarrollo",
      inicio: dia(-21),
      entrega: dia(24),
      url: "https://ublyo.com",
      usuario: "muestra@empresa-muestra.com",
      clave: "Muestra-2026",
      actualizado: momento(-1),
      precio: 2400,
      extras_usd: 300,
      pagos: [{ fecha: dia(-21), monto: 1200 }],
      tareas: tareas(
        [
          "Brief y guion de las llamadas",
          "Diseño de la voz",
          "Respuestas a las preguntas frecuentes",
          "Integración con la central telefónica",
          "Conexión con el CRM",
          "Pruebas con llamadas reales",
          "Ajustes después de las pruebas",
          "Capacitación al equipo",
          "Entrega",
        ],
        4,
        -21,
      ),
      extras: [
        { titulo: "Que también atienda en inglés", tipo: "nuevo", estado: "en_curso", inicio: dia(-5), fin: dia(10) },
        { titulo: "Avisar por WhatsApp cada llamada perdida", tipo: "mejora", estado: "pendiente", inicio: null, fin: null },
      ],
      documentos: [901, 902, 903].map(documento),
    },
    {
      ...base,
      id: ID(2),
      nombre: "Chatbot de WhatsApp para ventas",
      etapa: "revision",
      inicio: dia(-48),
      entrega: dia(3),
      url: "https://ublyo.com",
      usuario: "ventas@empresa-muestra.com",
      clave: "Chatbot-Muestra",
      actualizado: momento(0),
      precio: 1800,
      pagos: [
        { fecha: dia(-48), monto: 900 },
        { fecha: dia(-14), monto: 450 },
      ],
      tareas: tareas(
        [
          "Brief",
          "Catálogo de productos",
          "Respuestas y tono",
          "Conexión con WhatsApp Business",
          "Toma de pedidos",
          "Pagos con link",
          "Pruebas con clientes reales",
          "Revisión final con vos",
        ],
        7,
        -48,
      ),
      extras: [{ titulo: "Corregir el redondeo de los precios", tipo: "error", estado: "hecho", inicio: dia(-10), fin: dia(-8) }],
      documentos: [904].map(documento),
    },
    {
      ...base,
      id: ID(3),
      nombre: "Panel de métricas en vivo",
      etapa: "desarrollo",
      inicio: dia(-60),
      entrega: dia(-4),
      actualizado: momento(-2),
      precio: 3200,
      extras_usd: 400,
      pagos: [
        { fecha: dia(-60), monto: 1600 },
        { fecha: dia(-25), monto: 800 },
      ],
      tareas: tareas(
        [
          "Relevamiento de datos",
          "Diseño de las pantallas",
          "Conexión con ventas",
          "Conexión con stock",
          "Gráficos de ventas",
          "Alertas por correo",
          "Permisos por usuario",
          "Reporte semanal en PDF",
          "Pruebas de carga",
          "Entrega",
        ],
        7,
        -60,
      ),
      extras: [
        { titulo: "Sumar un tablero para el celular", tipo: "nuevo", estado: "en_curso", inicio: dia(-15), fin: dia(-2) },
        { titulo: "Exportar a Excel", tipo: "mejora", estado: "hecho", inicio: dia(-30), fin: dia(-22) },
      ],
      documentos: [906].map(documento),
    },
    {
      ...base,
      id: ID(4),
      nombre: "Automatización de facturas",
      etapa: "inicio",
      inicio: dia(-3),
      entrega: dia(38),
      actualizado: momento(-1),
      precio: 1500,
      pagos: [{ fecha: dia(-3), monto: 750 }],
      tareas: tareas(
        [
          "Reunión de arranque",
          "Muestras de facturas",
          "Lectura automática de facturas",
          "Carga en el sistema contable",
          "Avisos de facturas con errores",
          "Pruebas",
          "Entrega",
        ],
        1,
        -3,
      ),
      documentos: [907].map(documento),
    },
    {
      ...base,
      id: ID(5),
      nombre: "App interna de inventario",
      etapa: "pausa",
      inicio: dia(-75),
      entrega: null,
      actualizado: momento(-20),
      precio: 2000,
      pagos: [{ fecha: dia(-75), monto: 1000 }],
      tareas: tareas(
        ["Relevamiento", "Diseño", "Alta de productos", "Movimientos de stock", "Lector de códigos", "Entrega"],
        3,
        -75,
      ),
    },
    {
      ...base,
      id: ID(6),
      nombre: "Asistente de soporte por correo",
      etapa: "entregado",
      inicio: dia(-120),
      entrega: dia(-62),
      actualizado: momento(-62),
      precio: 2000,
      extras_usd: 250,
      pagos: [
        { fecha: dia(-120), monto: 1000 },
        { fecha: dia(-62), monto: 1250 },
      ],
      tareas: tareas(
        ["Brief", "Respuestas tipo", "Conexión con la casilla", "Derivación por urgencia", "Pruebas", "Entrega"],
        6,
        -120,
      ),
      extras: [{ titulo: "Respuestas en portugués", tipo: "nuevo", estado: "hecho", inicio: dia(-80), fin: dia(-65) }],
      documentos: [905].map(documento),
    },
    {
      ...base,
      id: ID(7),
      nombre: "Agente de reservas para el restaurante",
      etapa: "mantenimiento",
      inicio: dia(-200),
      entrega: dia(-150),
      mantenimiento: true,
      mantenimiento_desde: dia(-150),
      mantenimiento_usd: 150,
      url: "https://ublyo.com",
      usuario: "reservas@empresa-muestra.com",
      clave: "Reservas-Muestra",
      actualizado: momento(-7),
      precio: 1600,
      pagos: [
        { fecha: dia(-200), monto: 800 },
        { fecha: dia(-150), monto: 800 },
      ],
      tareas: tareas(
        ["Brief", "Conexión con el sistema de reservas", "Respuestas", "Recordatorios automáticos", "Pruebas", "Entrega"],
        6,
        -200,
      ),
      extras: [{ titulo: "Mensaje de cumpleaños a los clientes", tipo: "mejora", estado: "en_curso", inicio: dia(-7), fin: dia(14) }],
    },
  ];
}

/** El panel de muestra: los proyectos, con lo justo para la lista. */
export const panelMuestra = (): { cliente: string; proyectos: Proyecto[] } => ({
  cliente: CLIENTE_MUESTRA,
  proyectos: proyectos().map((p) => ({
    id: p.id,
    nombre: p.nombre,
    etapa: p.etapa,
    inicio: p.inicio,
    entrega: p.entrega,
    tareas: p.tareas.length,
    hechas: p.tareas.filter((t) => t.hecha).length,
  })),
});

/** Un proyecto de muestra entero, o null. */
export const proyectoMuestra = (id: string): Detalle | null => proyectos().find((p) => p.id === id.toLowerCase()) ?? null;
