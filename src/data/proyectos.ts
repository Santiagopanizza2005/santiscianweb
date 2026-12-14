// Proyectos: lo que desarrollamos para cada cliente. En la portada van en
// tarjetas (src/components/Proyectos.astro), del más nuevo al más viejo;
// cada tarjeta lleva a la página del proyecto (src/components/Caso.astro),
// en /proyectos/<slug>/, /en/projects/<slug>/ y /pt/projetos/<slug>/.
// - slug: la parte de la dirección de su página (igual en los tres idiomas).
// - nombre: la empresa.
// - categoria: a qué se dedica la empresa, en cada idioma.
// - fecha: el año en que se desarrolló.
// - pais: dónde está la empresa, en dos letras (su bandera tiene que estar
//   en public/banderas/).
// - sitio: la web de la empresa, sin "https://".
// - servicio: qué le hicimos ("Agente de IA").
// - logo / imagen: lo que se ve en la pantalla del marco. imagen es la
//   pantalla del agente (16:10), en public/proyectos/pantallas/, en dos
//   anchos: <nombre>-1000.webp y <nombre>-2000.webp (salen de los HTML de
//   pantallas/ con scripts/pantallas.mjs; la de Izrastzoff es una captura
//   del producto real). Si no hay, el logo de la
//   empresa (en public/proyectos/logos/, copia de logos-empresas/svg/color/;
//   se muestra en blanco) o, si no tiene logo, su nombre.
// - resumen: debajo del título de su página, qué es la empresa y qué
//   hicimos. El resto de lo que cuenta su página (el desafío, lo que
//   construimos y cómo funciona) va en
//   src/data/casos/<slug>.ts.
// Si la empresa tiene un testimonio (src/data/testimonios.ts), su página lo
// muestra solo.
import type { Textos } from "../lib/idioma";

export interface Proyecto {
  slug: string;
  nombre: string;
  categoria: Textos;
  fecha: string;
  pais: string;
  sitio: string;
  servicio: Textos;
  logo?: string;
  imagen?: string;
  resumen: Textos;
}

/** Un punto con título y una o dos frases (capacidades y pasos). */
export interface Punto {
  titulo: string;
  texto: string;
}

/**
 * Lo que cuenta la página de un proyecto, en src/data/casos/<slug>.ts:
 * - desafio: el problema que tenían (párrafos).
 * - solucion: lo que construimos (párrafos).
 * - capacidades: qué hace el agente (cuatro).
 * - pasos: cómo funciona, de punta a punta (cuatro).
 */
export interface Caso {
  desafio: Textos<string[]>;
  solucion: Textos<string[]>;
  capacidades: Textos<Punto[]>;
  pasos: Textos<Punto[]>;
}

const AGENTE: Textos = { es: "Agente de IA", en: "AI agent", pt: "Agente de IA" };

// En la web van ordenados por fecha, del más nuevo al más viejo; los del
// mismo año, en el orden de esta lista.
const LISTA: Proyecto[] = [
  {
    slug: "chronos",
    imagen: "pantallas/chronos",
    nombre: "Chronos",
    categoria: { es: "Fulfillment e-commerce", en: "E-commerce fulfillment", pt: "Fulfillment e-commerce" },
    fecha: "2026",
    pais: "MX",
    sitio: "chronosmexico.com",
    servicio: AGENTE,
    logo: "chronos.svg",
    resumen: {
      es: "Operador logístico de México: almacena, prepara y despacha los pedidos de tiendas online, y acompaña a sus clientes en la importación. Hicimos un agente de IA que revisa los documentos de cada embarque antes de que lleguen a la aduana.",
      en: "A Mexican logistics operator that stores, packs and ships orders for online stores, and supports its clients with imports. We built an AI agent that checks every shipment’s documents before they reach customs.",
      pt: "Operador logístico do México que armazena, separa e despacha os pedidos de lojas online e apoia seus clientes na importação. Criamos um agente de IA que revisa os documentos de cada embarque antes que cheguem à alfândega.",
    },
  },
  {
    slug: "glipsa",
    imagen: "pantallas/glipsa",
    nombre: "Glipsa",
    categoria: { es: "Puerto seco", en: "Dry port", pt: "Porto seco" },
    fecha: "2026",
    pais: "MX",
    sitio: "glipsa.com.mx",
    servicio: AGENTE,
    logo: "glipsa.svg",
    resumen: {
      es: "Grupo logístico intermodal portuario, con su puerto seco en Manzanillo, México. Hicimos un agente de IA que concilia las facturas de proveedores y transportistas con los servicios que realmente se prestaron.",
      en: "An intermodal port logistics group with its own dry port in Manzanillo, Mexico. We built an AI agent that reconciles supplier and carrier invoices against the services actually delivered.",
      pt: "Grupo logístico intermodal portuário, com seu porto seco em Manzanillo, no México. Criamos um agente de IA que concilia as faturas de fornecedores e transportadoras com os serviços realmente prestados.",
    },
  },
  {
    slug: "indioquimica",
    imagen: "pantallas/indioquimica",
    nombre: "Indioquímica",
    categoria: { es: "Química industrial", en: "Industrial chemicals", pt: "Química industrial" },
    fecha: "2026",
    pais: "AR",
    sitio: "indioquimica.com",
    servicio: AGENTE,
    logo: "indioquimica.svg",
    resumen: {
      es: "Empresa argentina de especialidades químicas para la industria, con clientes en Argentina y el Mercosur. Hicimos un agente de IA que anticipa los pedidos de cada cliente y prepara los certificados de análisis.",
      en: "An Argentine maker of specialty chemicals for industry, with clients across Argentina and Mercosur. We built an AI agent that anticipates each client’s orders and prepares the certificates of analysis.",
      pt: "Empresa argentina de especialidades químicas para a indústria, com clientes na Argentina e no Mercosul. Criamos um agente de IA que antecipa os pedidos de cada cliente e prepara os certificados de análise.",
    },
  },
  {
    slug: "bonell",
    imagen: "pantallas/bonell",
    nombre: "Bonell",
    categoria: { es: "Fabricación industrial", en: "Industrial manufacturing", pt: "Fabricação industrial" },
    fecha: "2026",
    pais: "US",
    sitio: "bonellmfg.com",
    servicio: AGENTE,
    logo: "bonell.svg",
    resumen: {
      es: "Fabricante de Illinois, Estados Unidos, de rodillos industriales a medida. Hicimos un agente de IA que arma la cotización técnica de cada pieza a partir del plano del cliente.",
      en: "An Illinois manufacturer of custom industrial rolls. We built an AI agent that puts together the technical quote for each part straight from the client’s drawing.",
      pt: "Fabricante de Illinois, nos Estados Unidos, de rolos industriais sob medida. Criamos um agente de IA que monta o orçamento técnico de cada peça a partir do desenho do cliente.",
    },
  },
  {
    slug: "loginet",
    imagen: "pantallas/loginet",
    nombre: "Loginet",
    categoria: { es: "Operador logístico", en: "Logistics operator", pt: "Operador logístico" },
    fecha: "2026",
    pais: "EC",
    sitio: "loginetgroup.com",
    servicio: AGENTE,
    logo: "loginet.svg",
    resumen: {
      es: "Operador logístico de Ecuador, con almacenamiento, transporte y distribución en Quito y Guayaquil. Hicimos un agente de IA que anticipa los retrasos de entrega y avisa al cliente final antes de que reclame.",
      en: "An Ecuadorian logistics operator offering warehousing, transport and distribution in Quito and Guayaquil. We built an AI agent that predicts delivery delays and lets the end customer know before they complain.",
      pt: "Operador logístico do Equador, com armazenagem, transporte e distribuição em Quito e Guayaquil. Criamos um agente de IA que antecipa os atrasos de entrega e avisa o cliente final antes que ele reclame.",
    },
  },
  {
    slug: "surus",
    imagen: "pantallas/surus",
    nombre: "Surus",
    categoria: { es: "Logística inversa", en: "Reverse logistics", pt: "Logística reversa" },
    fecha: "2026",
    pais: "ES",
    sitio: "surusin.com",
    servicio: AGENTE,
    logo: "surus.svg",
    resumen: {
      es: "Empresa española de economía circular: gestiona los excedentes, el stock obsoleto y los residuos de otras empresas para que se reutilicen o se reciclen. Hicimos un agente de IA que deja trazado el reciclaje y genera los certificados de cada cliente.",
      en: "A Spanish circular-economy company that handles other businesses’ surplus assets, obsolete stock and waste so they get reused or recycled. We built an AI agent that traces the recycling and issues each client’s certificates.",
      pt: "Empresa espanhola de economia circular que gerencia os excedentes, o estoque obsoleto e os resíduos de outras empresas para que sejam reutilizados ou reciclados. Criamos um agente de IA que rastreia a reciclagem e gera os certificados de cada cliente.",
    },
  },
  {
    slug: "gestlogistica",
    imagen: "pantallas/gestlogistica",
    nombre: "Gestlogística",
    categoria: { es: "Gestión logística", en: "Logistics management", pt: "Gestão logística" },
    fecha: "2026",
    pais: "EC",
    sitio: "gestlogistica.com",
    servicio: AGENTE,
    logo: "gestlogistica.svg",
    resumen: {
      es: "Empresa ecuatoriana de gestión logística y transporte. Hicimos un agente de IA que arma solo un panel con la rentabilidad real de cada cliente y de cada viaje.",
      en: "An Ecuadorian logistics and transport management company. We built an AI agent that automatically builds a dashboard with the real profitability of every client and every trip.",
      pt: "Empresa equatoriana de gestão logística e transporte. Criamos um agente de IA que monta sozinho um painel com a rentabilidade real de cada cliente e de cada viagem.",
    },
  },
  {
    slug: "guest-incoming",
    imagen: "pantallas/guest-incoming",
    nombre: "Guest Incoming",
    categoria: { es: "Turismo receptivo", en: "Destination management", pt: "Turismo receptivo" },
    fecha: "2026",
    pais: "ES",
    sitio: "guestincoming.com",
    servicio: AGENTE,
    logo: "guest-incoming.svg",
    resumen: {
      es: "Agencia receptiva (DMC) de España y Portugal: organiza alojamiento, traslados, guías y servicios para agencias de viajes de todo el mundo. Hicimos un agente de IA que arma las propuestas para las agencias en minutos.",
      en: "A destination management company (DMC) for Spain and Portugal that arranges accommodation, transfers, guides and services for travel agencies worldwide. We built an AI agent that puts together proposals for agencies in minutes.",
      pt: "Agência receptiva (DMC) da Espanha e de Portugal que organiza hospedagem, traslados, guias e serviços para agências de viagens do mundo todo. Criamos um agente de IA que monta as propostas para as agências em minutos.",
    },
  },
  {
    slug: "intelogsa",
    imagen: "pantallas/intelogsa",
    nombre: "Intelogsa",
    categoria: { es: "Transporte de carga", en: "Freight trucking", pt: "Transporte de cargas" },
    fecha: "2026",
    pais: "EC",
    sitio: "intelogsa.com",
    servicio: AGENTE,
    logo: "intelogsa.svg",
    resumen: {
      es: "Empresa de logística integral de Guayaquil, Ecuador, con transporte de carga y almacenamiento. Hicimos un agente de IA que factura solo cada actividad del depósito.",
      en: "An integrated logistics company in Guayaquil, Ecuador, offering freight transport and warehousing. We built an AI agent that bills every warehouse activity automatically.",
      pt: "Empresa de logística integrada de Guayaquil, no Equador, com transporte de cargas e armazenagem. Criamos um agente de IA que fatura sozinho cada atividade do armazém.",
    },
  },
  {
    slug: "nts-logistics",
    imagen: "pantallas/nts-logistics",
    nombre: "NTS Logistics",
    categoria: { es: "Transporte pesado", en: "Heavy hauling", pt: "Transporte pesado" },
    fecha: "2026",
    pais: "US",
    sitio: "ntslogistics.com",
    servicio: AGENTE,
    resumen: {
      es: "Empresa de transporte de Estados Unidos especializada en cargas pesadas y sobredimensionadas, de maquinaria a vehículos. Hicimos un agente de IA que gestiona los permisos de cada carga sobredimensionada.",
      en: "A US transport company specializing in heavy and oversized loads, from machinery to vehicles. We built an AI agent that handles the permits for every oversized load.",
      pt: "Empresa de transporte dos Estados Unidos especializada em cargas pesadas e superdimensionadas, de máquinas a veículos. Criamos um agente de IA que cuida das licenças de cada carga superdimensionada.",
    },
  },
  {
    slug: "izrastzoff",
    imagen: "pantallas/izrastzoff",
    nombre: "Izrastzoff",
    categoria: { es: "Inmobiliaria", en: "Real estate", pt: "Imobiliária" },
    fecha: "2025",
    pais: "AR",
    sitio: "izr.com.ar",
    servicio: { es: "Agente de voz con IA", en: "AI voice agent", pt: "Agente de voz com IA" },
    logo: "izrastzoff.svg",
    resumen: {
      es: "Inmobiliaria de Buenos Aires, Argentina. Hicimos un agente de voz con IA que atiende las llamadas fuera de horario y le manda al equipo todos los datos de cada llamada.",
      en: "A real estate agency in Buenos Aires, Argentina. We built an AI voice agent that answers calls after hours and sends the team every detail from each call.",
      pt: "Imobiliária de Buenos Aires, na Argentina. Criamos um agente de voz com IA que atende as ligações fora do horário e envia à equipe todos os dados de cada ligação.",
    },
  },
  {
    slug: "plm-logistics",
    imagen: "pantallas/plm-logistics",
    nombre: "PLM Logistics",
    categoria: { es: "Comercio exterior", en: "Cross-border logistics", pt: "Comércio exterior" },
    fecha: "2025",
    pais: "MX",
    sitio: "plmlogistics.com.mx",
    servicio: AGENTE,
    resumen: {
      es: "Empresa de logística de Nuevo Laredo, México, que opera en las aduanas de la frontera con Estados Unidos. Hicimos un agente de IA que genera y valida la Carta Porte de cada viaje.",
      en: "A logistics company in Nuevo Laredo, Mexico, working the customs crossings on the US border. We built an AI agent that generates and validates the Carta Porte for every trip.",
      pt: "Empresa de logística de Nuevo Laredo, no México, que opera nas alfândegas da fronteira com os Estados Unidos. Criamos um agente de IA que gera e valida a Carta Porte de cada viagem.",
    },
  },
  {
    slug: "midland-travel",
    imagen: "pantallas/midland-travel",
    nombre: "Midland Travel",
    categoria: { es: "Agencia de viajes", en: "Travel agency", pt: "Agência de viagens" },
    fecha: "2025",
    pais: "EC",
    sitio: "midlandtravel.com.ec",
    servicio: AGENTE,
    resumen: {
      es: "Agencia de viajes y operador turístico de Quito, Ecuador, que arma viajes por los Andes, la Amazonía y Galápagos. Hicimos un agente de IA que cotiza viajes de varios días y sigue a cada cliente hasta la salida.",
      en: "A travel agency and tour operator in Quito, Ecuador, putting together trips across the Andes, the Amazon and the Galápagos. We built an AI agent that quotes multi-day trips and follows up with each client until departure.",
      pt: "Agência de viagens e operadora de turismo de Quito, no Equador, que monta viagens pelos Andes, pela Amazônia e por Galápagos. Criamos um agente de IA que faz orçamentos de viagens de vários dias e acompanha cada cliente até o embarque.",
    },
  },
];

export const PROYECTOS: Proyecto[] = [...LISTA].sort((a, b) => b.fecha.localeCompare(a.fecha));

// Lo que cuenta la página de cada proyecto: un archivo por proyecto, con el
// nombre de su slug.
const CASOS = import.meta.glob<Caso>("./casos/*.ts", { eager: true, import: "default" });

/** Lo que cuenta la página de un proyecto (src/data/casos/<slug>.ts). */
export const casoDe = (slug: string): Caso => {
  const caso = CASOS[`./casos/${slug}.ts`];
  if (!caso) throw new Error(`Falta src/data/casos/${slug}.ts`);
  return caso;
};

/** Dónde están las páginas de los proyectos en cada idioma. */
export const RUTA_PROYECTOS: Textos = { es: "/proyectos/", en: "/en/projects/", pt: "/pt/projetos/" };

/** La pantalla de un proyecto, para un <img>: el navegador elige el ancho
 * según lo que ocupa (sizes, en cada lugar donde se muestra). */
export const capturaDe = (imagen: string) => ({
  src: `/proyectos/${imagen}-2000.webp`,
  width: 2000,
  height: 1250,
  srcset: [1000, 2000].map((w) => `/proyectos/${imagen}-${w}.webp ${w}w`).join(", "),
});

/** La página de un proyecto en cada idioma. */
export const urlsDe = (p: Proyecto): Textos => ({
  es: `${RUTA_PROYECTOS.es}${p.slug}/`,
  en: `${RUTA_PROYECTOS.en}${p.slug}/`,
  pt: `${RUTA_PROYECTOS.pt}${p.slug}/`,
});
