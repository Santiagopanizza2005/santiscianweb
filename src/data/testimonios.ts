// Testimonios de abajo de "Proceso", en una grilla (ver Testimonios.astro).
//
// Cada uno está en tres idiomas. El de `lang` es el original, tal cual lo
// aprobó cada persona (no cambiarlo sin su visto bueno), y es el que se ve
// por defecto. Los otros dos son traducciones, para el selector de idioma
// de arriba de la grilla.
// El orden hace que los tres que arrancan con "Trabajar con Santi…" nunca
// queden pegados (ni al lado ni abajo en la grilla de a 3).
// Las fotos se asignaron en el orden en que llegaron, que es el de la lista
// de empresas (Midland, PLM, Loginet, NTS, Bonell, Surus): sin confirmar
// quién es quién. Para cambiar una, se cambia `photo`.
// Falta el cargo de todos menos Dan Cahalane.

/** Los idiomas del selector, en el orden en que aparecen. */
export const IDIOMAS = ["es", "pt", "en"] as const;
export type Idioma = (typeof IDIOMAS)[number];

export interface Version {
  text: string;
  /** Frase que se destaca en azul: tiene que estar escrita igual en text. */
  highlight: string;
}

export interface Testimonio {
  name: string;
  /** Cargo en la empresa: "CEO", "Founder". Sin cargo, va solo la empresa. */
  role?: string;
  company: string;
  /**
   * Foto de perfil cuadrada, dentro de public/testimonios/, en WebP de
   * 192×192 (la foto se ve de 48px: alcanza hasta pantallas de 4x).
   * Sin foto, van sus iniciales.
   */
  photo?: string;
  /**
   * País de su nacionalidad, en dos letras (código ISO: "AR", "UY", "MX"):
   * su bandera va a la derecha del nombre. Tiene que estar en
   * public/banderas/ (hoy: AR, CO, EC, ES, MX, PT, US y UY). Para sumar otro país,
   * copiar su archivo de 3x2/ del paquete country-flag-icons (licencia MIT,
   * en public/banderas/LICENSE.txt) con el nombre en minúsculas: "cl.svg".
   */
  country: string;
  /** Idioma en que lo escribió: el original, el que se ve por defecto. */
  lang: Idioma;
  /** El texto en cada idioma (el de `lang`, el original). */
  texts: Record<Idioma, Version>;
}

export const TESTIMONIOS: Testimonio[] = [
  {
    name: "Valérie Frossard",
    country: "EC",
    company: "Midland Travel",
    photo: "valerie-frossard.webp",
    lang: "es",
    texts: {
      es: {
        text: "Trabajar con Santi ha sido una excelente experiencia. Nos ha ayudado a optimizar nuestro trabajo diario y organizar mejor nuestros servicios. Destacamos mucho su creatividad y compromiso.",
        highlight: "optimizar nuestro trabajo diario y organizar mejor nuestros servicios",
      },
      pt: {
        text: "Trabalhar com o Santi tem sido uma excelente experiência. Ele nos ajudou a otimizar nosso trabalho diário e organizar melhor nossos serviços. Destacamos muito sua criatividade e comprometimento.",
        highlight: "otimizar nosso trabalho diário e organizar melhor nossos serviços",
      },
      en: {
        text: "Working with Santi has been an excellent experience. He has helped us streamline our daily work and better organize our services. We especially value his creativity and commitment.",
        highlight: "streamline our daily work and better organize our services",
      },
    },
  },
  {
    name: "Jason Foltz",
    country: "US",
    company: "NTS Logistics",
    photo: "jason-foltz.webp",
    lang: "en",
    texts: {
      en: {
        text: "Working with Santi has been a great experience. He brings fresh ideas, understands our needs, and helps us improve the way we work. His dedication and professionalism really stand out.",
        highlight: "understands our needs, and helps us improve the way we work",
      },
      es: {
        text: "Trabajar con Santi ha sido una gran experiencia. Aporta ideas nuevas, entiende nuestras necesidades y nos ayuda a mejorar nuestra forma de trabajar. Su dedicación y profesionalismo realmente se destacan.",
        highlight: "entiende nuestras necesidades y nos ayuda a mejorar nuestra forma de trabajar",
      },
      pt: {
        text: "Trabalhar com o Santi tem sido uma ótima experiência. Ele traz ideias novas, entende nossas necessidades e nos ajuda a melhorar a forma como trabalhamos. Sua dedicação e profissionalismo realmente se destacam.",
        highlight: "entende nossas necessidades e nos ajuda a melhorar a forma como trabalhamos",
      },
    },
  },
  {
    name: "Alfredo Miranda Jiménez",
    country: "MX",
    company: "PLM Logistics",
    photo: "alfredo-miranda.webp",
    lang: "es",
    texts: {
      es: {
        text: "Trabajar con Santi ha sido una gran experiencia. Nos ha ayudado a mejorar nuestros procesos y facilitar la comunicación con nuestros clientes. Es muy profesional y siempre encuentra buenas soluciones.",
        highlight: "mejorar nuestros procesos y facilitar la comunicación con nuestros clientes",
      },
      pt: {
        text: "Trabalhar com o Santi tem sido uma ótima experiência. Ele nos ajudou a melhorar nossos processos e facilitar a comunicação com nossos clientes. É muito profissional e sempre encontra boas soluções.",
        highlight: "melhorar nossos processos e facilitar a comunicação com nossos clientes",
      },
      en: {
        text: "Working with Santi has been a great experience. He has helped us improve our processes and make communication with our clients easier. He is very professional and always finds good solutions.",
        highlight: "improve our processes and make communication with our clients easier",
      },
    },
  },
  {
    name: "Rodrigo Herrera",
    country: "EC",
    company: "Loginet",
    photo: "rodrigo-herrera.webp",
    lang: "es",
    texts: {
      es: {
        text: "Santi ha sido de gran ayuda para nuestra empresa. Sus soluciones nos han permitido mejorar la atención a nuestros clientes y trabajar de forma más eficiente. Estamos muy satisfechos con su trabajo.",
        highlight: "mejorar la atención a nuestros clientes y trabajar de forma más eficiente",
      },
      pt: {
        text: "O Santi tem sido de grande ajuda para nossa empresa. Suas soluções nos permitiram melhorar o atendimento aos nossos clientes e trabalhar de forma mais eficiente. Estamos muito satisfeitos com seu trabalho.",
        highlight: "melhorar o atendimento aos nossos clientes e trabalhar de forma mais eficiente",
      },
      en: {
        text: "Santi has been a great help to our company. His solutions have allowed us to improve our customer service and work more efficiently. We are very satisfied with his work.",
        highlight: "improve our customer service and work more efficiently",
      },
    },
  },
  {
    name: "Adolfo Cancelo",
    country: "ES",
    company: "Surus Inversa",
    photo: "adolfo-cancelo.webp",
    lang: "es",
    texts: {
      es: {
        text: "Trabajar con Santi ha sido una experiencia muy positiva. Ha aportado soluciones prácticas que nos ayudan a trabajar de forma más ágil y organizada. Destacamos su implicación y profesionalidad.",
        highlight: "soluciones prácticas que nos ayudan a trabajar de forma más ágil y organizada",
      },
      pt: {
        text: "Trabalhar com o Santi tem sido uma experiência muito positiva. Ele trouxe soluções práticas que nos ajudam a trabalhar de forma mais ágil e organizada. Destacamos seu envolvimento e profissionalismo.",
        highlight: "soluções práticas que nos ajudam a trabalhar de forma mais ágil e organizada",
      },
      en: {
        text: "Working with Santi has been a very positive experience. He has delivered practical solutions that help us work in a more agile and organized way. We value his involvement and professionalism.",
        highlight: "practical solutions that help us work in a more agile and organized way",
      },
    },
  },
  {
    name: "Dan Cahalane",
    country: "US",
    role: "CEO",
    company: "Bonell Manufacturing Company",
    photo: "dan-cahalane.webp",
    lang: "en",
    texts: {
      en: {
        text: "Santi has been a great asset to our team. His work has helped us improve internal processes and make daily operations more efficient. We truly appreciate his commitment and attention to detail.",
        highlight: "improve internal processes and make daily operations more efficient",
      },
      es: {
        text: "Santi ha sido un gran aporte para nuestro equipo. Su trabajo nos ha ayudado a mejorar los procesos internos y hacer más eficientes las operaciones diarias. Valoramos mucho su compromiso y su atención al detalle.",
        highlight: "mejorar los procesos internos y hacer más eficientes las operaciones diarias",
      },
      pt: {
        text: "O Santi tem sido um grande trunfo para nossa equipe. Seu trabalho nos ajudou a melhorar os processos internos e tornar as operações do dia a dia mais eficientes. Valorizamos muito seu comprometimento e atenção aos detalhes.",
        highlight: "melhorar os processos internos e tornar as operações do dia a dia mais eficientes",
      },
    },
  },
];
