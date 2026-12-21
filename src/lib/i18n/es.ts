import { BUSINESS, SERVICES, type CategoryId, type Service } from "@/lib/business";
import type { Dictionary } from "./en";

/**
 * Spanish copy (usted, US/Miami usage: "financiamiento", "estimado",
 * "cotización"). A faithful translation of en.ts and business.ts: it adds no
 * claim the English does not make, and keeps every hedge. Not yet reviewed by
 * the client or a native proofreader.
 *
 * Google reviews are deliberately NOT here. They stay verbatim in the
 * customer's own language; translating them would put words in their mouths.
 */

type ServiceCopy = Pick<Service, "name" | "heading" | "title" | "description" | "summary" | "intro" | "points" | "ctaName">;

const SERVICE_COPY: Record<string, ServiceCopy> = {
  "windows-and-doors": {
    name: "Puertas",
    title: "Instalación y cambio de puertas | Sur de la Florida",
    description:
      "Puertas nuevas y cambio de puertas, instaladas por un contratista general con licencia en Miami-Dade, Broward y Palm Beach. Estimados gratis, financiamiento disponible.",
    summary: "Instaladas por un solo contratista con licencia, como parte del trabajo.",
    intro:
      "Instalamos y cambiamos puertas por sí solas o como parte de una renovación, con el mismo permiso, calendario y contrato que el resto del trabajo. Se retira la puerta vieja, se preparan el hueco y el marco, y un solo contratista general con licencia coloca, remata y termina la puerta nueva.",
    points: [
      {
        title: "A la medida del hueco",
        body: "El hueco se mide antes de pedir nada, y el marco se prepara para que la puerta nueva cierre y selle bien.",
      },
      {
        title: "Parte de la renovación",
        body: "Las puertas se planifican con el resto del espacio, así los herrajes, los remates y el acabado se eligen junto con los pisos y las paredes.",
      },
      {
        title: "Un solo contratista con licencia",
        body: "El permiso cuando hace falta, el calendario y la responsabilidad quedan en manos de un único contratista general certificado de la Florida.",
      },
    ],
  },
  kitchen: {
    name: "Cocina",
    heading: "Remodelación de cocinas en el sur de la Florida",
    title: "Remodelación de cocinas en el sur de la Florida",
    description:
      "Remodelación completa de cocinas, del diseño y los permisos a la inspección final, por un contratista general certificado. De Miami a West Palm Beach.",
    summary: "Gestionada de principio a fin, del permiso al último detalle.",
    intro:
      "Florida Green Improvements remodela cocinas para propietarios desde Miami hasta West Palm Beach. Llevamos el proyecto desde el diseño y los permisos hasta la inspección final. Somos un contratista general certificado de la Florida, licencia CGC1529180.",
    points: [
      {
        title: "Planificación",
        body: "Los permisos, la aprobación de la construcción y la programación de materiales se resuelven antes de que nadie empiece a trabajar, para que el plazo que le damos sea el plazo que se cumple.",
      },
      {
        title: "Diseño",
        body: "Trabaje junto a nuestro equipo para diseñar la distribución y la estética y elegir materiales, accesorios y acabados, sin costo adicional. Le ofrecemos ayudas visuales para que pueda imaginar la cocina terminada.",
      },
      {
        title: "Construcción",
        body: "Un solo contratista general con licencia para todo el trabajo y un solo punto de contacto, desde la demolición hasta la inspección final.",
      },
    ],
  },
  bathroom: {
    name: "Baño",
    title: "Renovación de baños en Miami-Dade, Broward y Palm Beach",
    description:
      "Renovación completa de baños: accesorios, distribución, azulejos y plomería. Consulta gratis y financiamiento disponible. Contratista general con licencia CGC1529180.",
    summary: "Accesorios, distribución, azulejos y plomería en un solo proyecto.",
    intro:
      "Si está pensando en renovar su baño, vale la pena planificarlo con cuidado. Desde elegir los accesorios adecuados hasta crear una distribución funcional, hay mucho que considerar. Ya sea que quiera actualizar un baño existente o empezar desde cero, nuestro equipo puede ayudarle a diseñar un espacio que se adapte a la forma en que realmente lo usa.",
    points: [
      { title: "Distribución", body: "Un plano funcional pensado para el espacio que usted tiene, no una plantilla colocada encima." },
      { title: "Accesorios y acabados", body: "Una selección guiada por su presupuesto y por lo que resiste la humedad del sur de la Florida." },
      { title: "Todos los oficios juntos", body: "Azulejos, plomería y acabados coordinados bajo un solo contrato." },
    ],
  },
  remodeling: {
    name: "Mejoras para el hogar",
    title: "Mejoras para el hogar y remodelación interior en Miami",
    description:
      "Renovación interior completa de cocinas, baños y áreas de estar, por un contratista general con licencia en la Florida. Calificación de 4.7 en 49 reseñas de Google.",
    summary: "Renovación interior de toda la casa bajo un solo contrato.",
    intro:
      "Nuestro trabajo de renovación interior abarca desde la remodelación de cocinas y baños hasta el rediseño de las áreas de estar. Nos enfocamos en la calidad de la obra y de los acabados: interiores que funcionan como usted vive y que conservan su calidad años después de terminar el trabajo.",
    points: [
      {
        title: "Cocinas y baños",
        body: "Renovar la cocina y el baño puede aumentar considerablemente el valor de su casa. Por todo el tiempo que se pasa en estos espacios, mejorar su organización y eficiencia se aprovecha por partida doble.",
      },
      { title: "Áreas de estar", body: "Reconfiguración, acabados y muebles empotrados diseñados en torno a la estructura existente." },
      { title: "Un solo contratista", body: "Un único contratista general con licencia a cargo del permiso, el calendario y la responsabilidad." },
    ],
  },
  "artificial-turf": {
    name: "Césped artificial",
    title: "Instalación de césped artificial en el sur de la Florida",
    description:
      "Césped artificial de bajo mantenimiento para jardines, azoteas, patios y terrazas. Sin agua y seguro para niños y mascotas. Instaladores con licencia, seguro y verificación de antecedentes.",
    summary: "Sin agua, de bajo mantenimiento y seguro para niños y mascotas.",
    intro:
      "La instalación de césped artificial consiste en preparar el área, colocar la base e instalar el césped: una alternativa de bajo mantenimiento al césped natural que se mantiene verde sin agua. También es un gasto fijo menos en el presupuesto del hogar: nada que regar, nada que cortar y nada que abonar, de modo que el jardín deja de sumar a las facturas mensuales y conserva el mismo color durante toda la temporada seca.",
    points: [
      {
        title: "Bajo mantenimiento",
        body: "Una superficie sin agua, segura para niños y mascotas, fácil de limpiar y apta por igual para jardines, azoteas, patios y terrazas.",
      },
      {
        title: "Instaladores de confianza",
        body: "Todos nuestros instaladores son locales, con licencia y seguro. Verificamos los antecedentes de todas las personas que entrarán a su hogar.",
      },
      { title: "Apoyo a los profesionales locales", body: "Las cuadrillas de su proyecto son oficios locales, no un equipo subcontratado que viene de fuera." },
    ],
  },
  "outdoor-living": {
    name: "Renovación de espacios exteriores",
    heading: "Cocinas exteriores en el sur de la Florida",
    title: "Cocinas exteriores y pérgolas, sur de la Florida",
    description:
      "Cocinas exteriores, summer kitchens y pérgolas de Miami a West Palm Beach, en un solo contrato con un contratista general certificado de la Florida.",
    summary: "Cocinas exteriores, pérgolas, césped y renovación exterior completa.",
    intro:
      "Una cocina exterior, una pérgola y el pavimento que las rodea funcionan mejor cuando se planifican como un solo proyecto. Florida Green Improvements diseña y construye espacios exteriores para casas desde Miami hasta West Palm Beach con un solo contrato. Somos un contratista general certificado de la Florida, licencia CGC1529180.",
    points: [
      {
        title: "Césped artificial",
        body: "Un césped sin agua colocado como parte del mismo trabajo, con la base preparada junto con el pavimento y las estructuras, no después.",
      },
      {
        title: "Cocinas exteriores",
        body: "Encimera, cocción y almacenamiento integrados en el espacio, con la plomería y la electricidad planificadas desde el principio en lugar de añadirse después.",
      },
      {
        title: "Pérgolas",
        body: "Una estructura de sombra con el tamaño y la ubicación adecuados para la forma en que realmente usa el jardín, con permiso y construida como parte del mismo trabajo.",
      },
    ],
  },
};

const services: Service[] = SERVICES.map((s) => ({ ...s, heading: undefined, ctaName: undefined, ...SERVICE_COPY[s.slug] }));
const name = (slug: string) => SERVICE_COPY[slug].name;

const categories: Dictionary["categories"] = [
  {
    id: "indoor",
    label: "Renovación interior",
    short: "Interior",
    anchor: "indoor",
    blurb:
      "Cocinas, baños, mejoras para toda la casa y puertas, habitación por habitación, bajo un solo contrato.",
  },
  {
    id: "outdoor",
    label: "Renovación exterior",
    short: "Exterior",
    anchor: "outdoor",
    blurb: "Césped artificial, cocinas exteriores, pérgolas y espacios exteriores completos.",
  },
];

const byCategory = (id: CategoryId) => services.filter((s) => s.category === id);

export const es: Dictionary = {
  /**
   * Alt text by image path (Dec 2026). Every photograph on the site is
   * licensed stock (see the CREDITS.json files), so each one describes what
   * is in the picture and never calls it a Florida Green project.
   * Background photographs behind text keep alt="" on purpose.
   */
  imageAlt: {
    "/atmosphere/hero-luxury.webp": "Casa moderna blanca con ventanales de piso a techo y césped verde",
    "/atmosphere/statement-luxury.webp": "Sala de doble altura con escalera de vidrio y lámpara colgante",
    "/process/plan.webp": "Planos de obra con un lápiz y una regla de escala",
    "/process/design.webp": "Muestras de piedra, azulejo y acabados una junto a otra",
    "/process/build.webp": "Sala con paredes revestidas de madera, chimenea y candelabros",
    "/showcase/about.webp": "Casa moderna de una planta con un gran césped y una terraza exterior",
    "/showcase/kitchen.webp": "Isla de cocina con encimera de mármol, taburetes y estufa de gas",
    "/showcase/bathroom.webp": "Bañera blanca exenta sobre piso de mármol junto a un ventanal",
    "/showcase/remodeling.webp": "Sala con sofá seccional gris, estanterías empotradas y puertas corredizas de vidrio",
    "/showcase/artificial-turf.webp": "Patio con césped artificial, pasos de piedra y sillas de exterior",
    "/showcase/outdoor-living.webp": "Cocina exterior con encimera de piedra y placa de cocción bajo una pérgola",
    "/showcase/windows-and-doors.webp": "Espacio abierto con piso de madera y puertas de vidrio de piso a techo",
    "/atmosphere/hero-kitchen.webp": "Cocina blanca con isla de mármol en cascada, taburetes dorados y lámparas colgantes",
    "/atmosphere/hero-bathroom.webp": "Baño de mármol con bañera exenta, espejo de marco dorado y mueble de madera",
    "/atmosphere/hero-remodeling.webp": "Sala luminosa con techo abovedado, chimenea y piso de madera clara",
    "/atmosphere/hero-artificial-turf.webp": "Franja de césped artificial entre losas de piedra y grava",
    "/atmosphere/hero-outdoor-living.webp": "Terraza cubierta con cocina exterior y parrilla frente al patio",
    "/atmosphere/hero-windows-and-doors.webp": "Casa moderna de dos plantas con grandes puertas corredizas de vidrio en ambos pisos",
  } as Record<string, string>,
  licenseLabel: "Contratista General Certificado de la Florida",
  tagline: "Abra la puerta a la casa de sus sueños",
  license: "Licencia",
  googleReviews: "reseñas de Google",
  requestQuote: "Solicite una cotización",
  home_: "Inicio",
  services,
  categories,
  faqs: [
    {
      q: "¿Qué servicios ofrece Florida Green Improvements?",
      a: "Ofrecemos remodelación de cocinas, remodelación de baños, mejoras para toda la casa, renovación exterior (césped artificial, cocinas exteriores y pérgolas) e instalación de puertas.",
    },
    {
      q: "¿Sus contratistas tienen licencia y seguro?",
      a: `Sí. Contamos con licencia completa (${BUSINESS.license}) y seguro. Nuestro equipo está formado por profesionales con años de experiencia específica en el sector, y se verifican los antecedentes de cada instalador que entrará a su hogar.`,
    },
    {
      q: "¿Cuánto dura un proyecto típico de principio a fin?",
      a: "Depende de la complejidad y del alcance. Trabajamos para terminar los proyectos de forma eficiente sin descuidar la calidad de la obra, y le damos un plazo estimado durante la consulta.",
    },
    {
      q: "¿Cobran por un estimado o por una consulta de diseño?",
      a: "No. Los estimados son gratis y sin compromiso, y la consulta de diseño (distribución, materiales, accesorios y acabados, con ayudas visuales para que vea el espacio antes de construirlo) está incluida sin costo adicional.",
    },
    {
      q: "¿Ofrecen financiamiento?",
      a: "Sí. Hay financiamiento disponible a través de los bancos y programas de financiamiento con los que trabajamos, sujeto a la aprobación del prestamista. Pregúntenos durante la visita a su hogar.",
    },
    {
      q: "¿En qué áreas trabajan?",
      a: `Trabajamos en los condados de Miami-Dade, Broward y Palm Beach, incluidos ${BUSINESS.address.locality}, Miami y Aventura.`,
    },
    {
      q: "¿Sus productos son ecológicos?",
      a: "Damos prioridad a la sostenibilidad y a la responsabilidad ambiental al seleccionar los productos. Los materiales que especificamos para las remodelaciones se eligen para reducir el impacto ambiental y para durar.",
    },
  ],
  financing: {
    eyebrow: "Financiamiento",
    heading: "Financiamiento disponible.",
    intro:
      "Para mantener, reparar o renovar su hogar, puede obtener un préstamo para mejoras del hogar. Hay varias opciones de financiamiento y vale la pena evaluar cada una con calma. Hable con nosotros y haremos que alguien le explique las opciones y encuentre el mejor enfoque para su proyecto.",
    cards: [
      {
        title: "Financiamiento flexible",
        body: "Financiamiento organizado en torno a su proyecto, para que el trabajo pueda empezar sin un esfuerzo inicial para el presupuesto de su hogar.",
      },
      {
        title: "Aprobación sencilla",
        body: "Un trámite rápido y fluido, pensado para ser accesible sea cual sea su historial de crédito.",
      },
    ],
    disclaimer:
      "El financiamiento está sujeto a la aprobación y a las condiciones del prestamista. Pregúntenos durante la visita a su hogar y le confirmaremos qué hay disponible para su proyecto.",
  },
  whyChooseUs: [
    {
      title: "Experiencia profesional",
      body: "Nuestros técnicos aportan años de experiencia y el mejor equipo del sector en cada instalación.",
    },
    {
      title: "Materiales de la mejor calidad",
      body: "Todos nuestros materiales son del más alto nivel: dan a su hogar la protección que necesita y además ahorran en sus costos de energía.",
    },
    {
      title: "Satisfacción del cliente",
      body: "Garantizamos nuestro trabajo y nos esforzamos por que nuestros clientes queden contentos, con comunicación clara y un servicio confiable desde la primera llamada hasta la inspección final.",
    },
    {
      title: "Soluciones accesibles",
      body: "Hay financiamiento disponible a través de los bancos y programas de financiamiento con los que trabajamos, sujeto a la aprobación del prestamista.",
    },
    {
      title: "Más valor para su casa",
      body: "Las casas con cocinas y baños actualizados mantienen un valor de mercado más alto y encuentran comprador más rápido en el mercado de la Florida.",
    },
    {
      title: "Facturas de servicios más bajas",
      body: "El césped artificial no necesita riego, ni corte, ni abono, así el jardín deja de sumar a las facturas mensuales.",
    },
  ],
  meta: {
    ogLocale: "es_US",
    title: `${BUSINESS.name} | Cocinas, baños y espacios exteriores`,
    description:
      "Contratista general con licencia en Miami-Dade, Broward y Palm Beach. Cocinas, baños, remodelaciones completas, césped, espacios exteriores y puertas. Calificación de 4.7 en 49 reseñas de Google. Licencia CGC1529180.",
    ogDescription:
      "Contratista general con licencia en North Miami Beach. Calificación de 4.7 en 49 reseñas de Google. Licencia CGC1529180.",
    twitterDescription:
      "Contratista general con licencia en North Miami Beach. Calificación de 4.7 en 49 reseñas de Google.",
    ogAlt:
      "Florida Green Improvements, contratista general con licencia en North Miami Beach, Florida. Licencia CGC1529180. Calificación de 4.7 en 49 reseñas de Google.",
    catalogName: "Servicios de mejoras para el hogar",
    aboutTitle: "Nosotros: contratista general con licencia en North Miami Beach",
    aboutDescription:
      "Florida Green Improvements es un contratista general con licencia (CGC1529180) en Miami-Dade, Broward y Palm Beach, con calificación de 4.7 en 49 reseñas de Google. Un equipo, un permiso, un punto de contacto.",
    contactTitle: "Contacto y estimados gratis",
    contactDescription:
      "Solicite un estimado gratis a Florida Green Improvements. Contratista general con licencia en la Florida, CGC1529180, en Miami-Dade, Broward y Palm Beach. Llame al (786) 238-1213.",
  },
  skipLink: "Saltar al contenido",
  home: {
    heroLede:
      "Cocinas, remodelaciones completas y espacios exteriores para hogares del sur de la Florida que tienen que sobrevivir la temporada y seguir luciendo así.",
    licensedInsured: "Con licencia y seguro",
    area: "Miami-Dade, Broward y Palm Beach",
    aboutEyebrow: "Nosotros",
    aboutHeading: "Un solo contratista para todo el trabajo.",
    aboutBody:
      "Florida Green Improvements es un contratista general con licencia que trabaja en remodelación de cocinas y baños, renovación exterior y puertas. Un permiso, un calendario, un punto de contacto, desde el primer plano hasta la inspección final.",
    aboutCta: "Conozca la empresa",
    servicesHeading: "Servicios",
    processHeading: "Cómo funciona",
    process: [
      {
        title: "Planificación",
        body: "Los permisos, la aprobación de la construcción y la programación de materiales se resuelven antes de que nadie empiece a trabajar, para que el plazo que le damos sea el plazo que se cumple.",
      },
      {
        title: "Diseño",
        body: "Revisamos con usted la distribución, los materiales, los accesorios y los acabados, con ayudas visuales para que vea el espacio antes de construirlo. Sin costo adicional.",
      },
      {
        title: "Construcción",
        body: "Un solo contratista general con licencia se hace cargo del permiso, el calendario y la responsabilidad, desde la demolición hasta la inspección final.",
      },
    ],
    freeConsultation: "Consulta gratis",
    freeEstimates: "Estimados gratis",
    ctaHeading: "¿Listo para transformar su espacio?",
    ctaBody:
      "Cuéntenos qué tiene en mente. Iremos a verlo con calma y le daremos un precio en el que puede confiar.",
  },
  about: {
    nav: "Nosotros",
    eyebrow: "Desde 2023",
    heading: "Hecho por gente que contesta el teléfono",
    whoWeAre: "Quiénes somos",
    lead: "Florida Green Improvements ofrece servicios de construcción y mejoras para el hogar de alta calidad a un precio accesible. Como equipo de expertos, entregamos un trabajo excepcional y usamos nuestro conocimiento y experiencia para transformar su hogar.",
    body: "Somos un contratista general con licencia en la Florida, lo que significa que una sola empresa se hace cargo del permiso, el calendario y la responsabilidad de todo el trabajo: renovación interior completa, todo lo que está fuera de las paredes y puertas. Usted no tiene que coordinar cinco oficios. Solo llama a un número.",
    onRecord: "Datos comprobables",
    trades: "Oficios bajo un solo contrato",
    ctaHeading: "¿Listo para transformar su espacio?",
  },
  contactPage: {
    nav: "Contacto",
    eyebrow: "Estimados gratis · Sin compromiso",
    heading: "Cuéntenos qué tiene en mente",
  },
  service: {
    overview: "Resumen",
    detail: "Detalles",
    freeEstimate: "Estimado gratis",
    cta: (n: string) => `Hablemos de su proyecto de ${n}`,
    also: "También de Florida Green",
  },
  notFound: {
    heading: "Esta página no existe",
    body: "Es posible que el enlace esté desactualizado. Todo lo que hacemos está en la página principal, o llámenos y le indicaremos dónde encontrarlo.",
    back: "Volver al inicio",
  },
  footer: {
    blurb:
      "Un contratista general con licencia en la Florida que trabaja en remodelación de cocinas y baños, renovación exterior y puertas en Miami-Dade, Broward y Palm Beach.",
    services: "Servicios",
    contact: "Contacto",
    onInstagram: "Florida Green Improvements en Instagram",
    onFacebook: "Florida Green Improvements en Facebook",
    financing: "Financiamiento",
    faq: "Preguntas frecuentes",
    siteBy: "Sitio por",
  },
  reviews: {
    eyebrow: "Reseñas",
    heading: "Lo que dicen nuestros clientes en Google",
    stars: (n: number) => `${n} de 5 estrellas`,
    readFull: "Lea la reseña completa en Google",
    verified: "Reseña verificada de Google",
    readAll: (n: number) => `Lea las ${n} reseñas`,
    note: "Las reseñas se muestran tal como el cliente las escribió en Google, en su idioma original.",
  },
  why: {
    eyebrow: "Por qué elegirnos",
    heading: "Por qué los propietarios eligen a Florida Green",
    body: "Nuestro compromiso es dar el mejor servicio a propietarios como usted: un trabajo que resiste el clima de la Florida, a un precio que se ajusta a su presupuesto.",
    cta: "Pida un estimado gratis",
  },
  financingUi: {
    heading: "Financiamiento disponible",
    subheading: "Pregúntenos en la visita",
    cta: "Vea sus opciones",
  },
  faqUi: {
    eyebrow: "Preguntas frecuentes",
    heading: "¿Tiene alguna pregunta?",
    body: "Si tiene una pregunta, vea si ya la respondimos aquí abajo: estas son las que más nos hacen.",
    cta: "Pregúntenos otra cosa",
  },
  client: {
    locale: "es",
    nav: {
      primary: [
        { href: "/#work", label: "Proyectos" },
        { href: "/#services", label: "Servicios" },
        { href: "/about", label: "Nosotros" },
        { href: "/contact", label: "Contacto" },
      ],
      categories: categories.map((c) => ({
        id: c.id,
        label: c.label,
        anchor: c.anchor,
        services: byCategory(c.id).map((s) => ({ slug: s.slug, name: s.name })),
      })),
      homeLabel: "Florida Green Improvements: inicio",
      freeConsultation: "Consulta gratis",
      openMenu: "Abrir menú",
      closeMenu: "Cerrar menú",
      menu: "Menú",
      call: "Llamar",
      requestQuote: "Pedir cotización",
      language: "Idioma",
    },
    consent: {
      label: "Preferencias de cookies",
      body: "Usamos Google Analytics para saber cómo llega la gente a este sitio. No se guarda nada en su dispositivo a menos que usted acepte.",
      accept: "Aceptar",
      decline: "Rechazar",
    },
    form: {
      serviceOptions: SERVICES.map((s) => ({ value: s.name, label: name(s.slug) })),
      genericError: "Algo salió mal. Inténtelo de nuevo.",
      networkError: "No pudimos conectar con el servidor. Revise su conexión e inténtelo de nuevo.",
      received: "Solicitud recibida",
      thanks: "Gracias, ya la tenemos.",
      followUp: "Nos comunicaremos pronto para acordar un momento en que podamos ir a ver el trabajo con calma.",
      name: "Nombre",
      namePlaceholder: "Su nombre completo",
      phone: "Teléfono",
      email: "Correo electrónico",
      emailPlaceholder: "usted@ejemplo.com",
      need: "¿Qué necesita?",
      selectService: "Seleccione un servicio",
      somethingElse: "Otra cosa",
      about: "Sobre el proyecto",
      aboutPlaceholder: "¿Qué tiene pensado, más o menos, y dónde está la propiedad?",
      help: "Con una o dos frases basta; después le pediremos los detalles.",
      sending: "Enviando…",
      send: "Enviar solicitud",
    },
    popup: {
      offer: "Estimado gratis · Sin compromiso",
      heading: "Renueve su hogar",
      lede: "Díganos qué parte de la casa quiere renovar. Iremos a verla con calma y le daremos un precio en el que puede confiar.",
      question: "¿Qué quiere renovar?",
      categories: [
        { label: "Cocina", service: "Kitchen" },
        { label: "Baño", service: "Bathroom" },
        { label: "Espacio exterior", service: "Outdoor Living Renovation" },
        { label: "Puertas", service: "Doors" },
      ],
      cta: "Pida una cotización gratis",
      close: "Cerrar",
    },
    contact: {
      showcase: ["Cocinas", "Baños", "Remodelación", "Césped artificial", "Espacios exteriores"],
      showcaseAlt: ["Isla de cocina con encimera de mármol, taburetes y estufa de gas", "Bañera blanca exenta sobre piso de mármol junto a un ventanal", "Sala con sofá seccional gris, estanterías empotradas y puertas corredizas de vidrio", "Patio con césped artificial, pasos de piedra y sillas de exterior", "Cocina exterior con encimera de piedra y placa de cocción bajo una pérgola"],
      offer: "Estimado gratis · Sin compromiso",
      heading: "Cuéntenos qué tiene en mente",
      body: "Iremos a ver el trabajo con calma y le daremos un precio en el que puede confiar.",
      requestQuote: "Solicite una cotización",
      callUs: "Llámenos",
      hours: "Lunes a viernes, 9 a. m.–5 p. m.",
      office: "Oficina",
      reviews: "reseñas",
      previous: "Imagen anterior",
      next: "Imagen siguiente",
    },
  },
};
