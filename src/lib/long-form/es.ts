import type { Guide, LongForm } from "./types";

/** Faithful translation of ./en.ts (usted, US usage). It adds no claim the English does not make. */
export const serviceLongForm: Record<string, LongForm> = {
  kitchen: {
    sections: [
      {
        id: "included",
        heading: "Qué incluye la remodelación completa de una cocina",
        blocks: [
          { p: "Una remodelación completa suele ir más allá de cambiar gabinetes y encimeras. Según lo que usted quiera, el trabajo puede incluir:" },
          {
            ul: [
              "**Cambios de distribución:** mover el fregadero, la estufa o el refrigerador, abrir una pared o añadir una isla.",
              "**Gabinetes, encimeras y salpicadero.**",
              "**Plomería** para el fregadero, el lavaplatos, la máquina de hielo y los accesorios nuevos.",
              "**Electricidad:** circuitos dedicados para los electrodomésticos, iluminación y tomas donde usted prepara la comida.",
              "**Ventilación** para la campana.",
              "**Pisos, drywall, pintura y molduras.**",
              "**Instalación de electrodomésticos y conexiones finales.**",
            ],
          },
          { p: "Antes de firmar, revise que el alcance por escrito diga qué está incluido y qué no." },
        ],
      },
      {
        id: "decisions",
        heading: "Decisiones que conviene tomar antes de la demolición",
        blocks: [
          { p: "**Distribución.** Dejar el fregadero y la estufa donde están suele costar menos que moverlos, porque la plomería, el gas y la ventilación se quedan en su sitio. Moverlos puede valer la pena si la distribución actual no funciona para su forma de cocinar. Pida el precio de las dos opciones antes de decidir." },
          { p: "**Gabinetes.** Pregunte cuánto tardan en llegar cuando los elija. Pedirlos antes de la demolición acorta el tiempo que pasará sin cocina." },
          { p: "**Electrodomésticos.** Los huecos de los gabinetes se hacen a la medida de los electrodomésticos. Tenga los modelos exactos, o al menos sus fichas técnicas, antes de pedir los gabinetes." },
          { p: "**Encimeras.** Las encimeras de piedra se miden en la casa cuando los gabinetes bajos ya están instalados, y después se fabrican. Elija pronto el material y el borde para que la fabricación empiece en cuanto estén los gabinetes." },
        ],
      },
      {
        id: "permits",
        heading: "Permisos para remodelar una cocina",
        blocks: [
          { p: "La ley de la Florida exige un permiso para modificar o reparar un edificio, salvo que el trabajo esté exento. Mover plomería, añadir circuitos o cambiar paredes son modificaciones, así que cuente con un permiso e inspecciones. El departamento de construcción de su zona decide qué exige cada trabajo." },
          { p: "En contratos de más de $2,500, la ley de la Florida también pide un Notice of Commencement (aviso de inicio de obra), un formulario corto que se registra en la oficina del secretario del condado antes de empezar." },
          { p: "Nosotros gestionamos los permisos y programamos las inspecciones como parte del trabajo. La plomería y la electricidad las hacen contratistas con licencia en esos oficios, como exige la ley de la Florida. Nuestra [guía de permisos de remodelación](/guides/remodeling-permits) explica los detalles por condado." },
        ],
      },
      {
        id: "during",
        heading: "Qué pasa en su casa durante la obra",
        blocks: [
          { p: "**Su cocina quedará fuera de servicio.** Piense dónde tendrá un refrigerador, un microondas y un lugar para lavar los platos." },
          { p: "**El orden habitual** es este: protección y demolición, plomería y electricidad dentro de las paredes, inspección, drywall, gabinetes, medición e instalación de encimeras, salpicadero, electrodomésticos y accesorios, y la inspección final." },
        ],
      },
      {
        id: "problems",
        heading: "Qué puede salir mal y cómo prepararse",
        blocks: [
          { p: "**Daños ocultos.** El daño por agua bajo el fregadero o detrás del lavaplatos, las termitas y el cableado antiguo suelen aparecer después de la demolición. Reserve una parte del presupuesto y acuerde por escrito cómo se cotiza y se aprueba el trabajo adicional." },
          { p: "**Materiales que llegan tarde.** Un gabinete que falta o un electrodoméstico sin existencias puede parar la obra. Confirme pedidos y fechas de entrega antes de la demolición." },
          { p: "**Una inspección que no pasa.** Hay que corregir el trabajo e inspeccionarlo otra vez, y eso retrasa a todos los oficios que vienen después." },
        ],
      },
      {
        id: "kitchen-and-bath",
        heading: "Cocina y baño en un solo proyecto",
        blocks: [
          { p: "Si también piensa remodelar un baño, los dos trabajos pueden ir en un mismo proyecto. La plomería y la electricidad se planifican juntas y usted pasa por un solo período de obra en vez de dos. Vea [remodelación de baños](/services/bathroom) o, si el proyecto llega a más partes de la casa, [remodelación interior](/services/remodeling)." },
        ],
      },
      {
        id: "cost",
        heading: "Cuánto cuesta remodelar una cocina",
        blocks: [
          { p: "El costo depende del tamaño de la cocina, de si cambia la distribución, de la línea de gabinetes, del material de las encimeras y de los electrodomésticos. Le damos un precio después de ver la cocina y escuchar lo que quiere. [Cuéntenos cómo es su cocina](/contact) y qué no le funciona hoy." },
        ],
      },
    ],
    faqHeading: "Preguntas sobre la remodelación de cocinas",
    faqs: [
      {
        q: "¿Necesito un permiso para remodelar mi cocina en la Florida?",
        a: "En la mayoría de los casos, sí. La ley de la Florida exige un permiso para modificar o reparar un edificio, salvo que el trabajo esté exento, y mover plomería, añadir circuitos o cambiar paredes son modificaciones. El departamento de construcción de su zona decide qué exige su trabajo.",
      },
      {
        q: "¿Cuánto tiempo estaré sin cocina?",
        a: "Depende del alcance y de lo que tarden en llegar los materiales. Lo que más acorta ese tiempo es elegir gabinetes y electrodomésticos antes de la demolición. Pida un calendario por escrito antes de empezar.",
      },
      {
        q: "¿Ahorro si mantengo la misma distribución?",
        a: "Normalmente, sí. Dejar el fregadero, la estufa y el refrigerador donde están evita mover plomería, gas y ventilación. Si la distribución actual no le sirve, pida el precio de las dos opciones para comparar.",
      },
      { q: "¿Remodelan cocinas en condominios?", a: "No. No hacemos proyectos en condominios." },
      {
        q: "¿Cómo compruebo su licencia?",
        a: "Busque la licencia CGC1529180 en [myfloridalicense.com](https://www.myfloridalicense.com/wl11.asp?mode=0), el sitio del Departamento de Regulación Comercial y Profesional de la Florida. Muestra el tipo de licencia y su estado.",
      },
    ],
  },
  "outdoor-living": {
    sections: [
      {
        id: "outdoor-kitchens",
        heading: "Cocinas exteriores o summer kitchens",
        blocks: [
          { p: "En el sur de la Florida, a la cocina exterior se le suele llamar summer kitchen. Es un área para cocinar y comer construida en el patio o en la terraza cubierta, y normalmente combina:" },
          {
            ul: [
              "Una encimera con gabinetes o almacenamiento debajo.",
              "Una parrilla empotrada y, si las quiere, una hornilla lateral, un fregadero, un refrigerador o una máquina de hielo.",
              "Iluminación y tomas para electrodomésticos pequeños.",
              "Una barra o un comedor al lado.",
            ],
          },
          { p: "Cada equipo que añade puede cambiar lo que tiene que pasar bajo tierra. Un fregadero necesita agua y desagüe. El refrigerador y las luces necesitan circuitos eléctricos. Una parrilla de gas necesita una línea de gas o un tanque de propano. Estas conexiones van en el diseño, antes de echar el concreto." },
        ],
      },
      {
        id: "decisions",
        heading: "Lo que decide usted",
        blocks: [
          { p: "**Ubicación.** Cerca de la cocina interior para llevar y traer la comida, y en un punto donde el humo no entre en la casa ni cruce el comedor." },
          { p: "**Techo.** Una cocina abierta, bajo una pérgola o bajo un techo sólido. La sombra cambia cuánto la usará en verano y cuánto sol y lluvia reciben la encimera y los equipos." },
          { p: "**Materiales.** Afuera, las encimeras y los frentes reciben sol directo, lluvia fuerte y, cerca de la costa, aire salado. Pregunte qué mantenimiento necesita cada opción antes de elegir." },
          { p: "**Electrodomésticos.** Elíjalos pronto. Su tamaño fija las medidas de la encimera, y lo que consumen de electricidad y gas define las conexiones." },
        ],
      },
      {
        id: "pergolas",
        heading: "Pérgolas y estructuras de sombra",
        blocks: [
          { p: "Una pérgola da sombra a un comedor, a una cocina exterior o a parte de la terraza de la piscina. Le damos el tamaño y la ubicación según el uso que usted le dará, y la construimos como parte del mismo trabajo." },
          { p: "La pérgola pasa afuera toda la temporada de huracanes, así que el anclaje importa tanto como el aspecto. El departamento de construcción puede pedir planos de ingeniería antes de dar el permiso." },
        ],
      },
      {
        id: "turf",
        heading: "Césped artificial en el mismo plan",
        blocks: [
          { p: "También instalamos [césped artificial](/services/artificial-turf) entre adoquines, alrededor de una piscina existente y en zonas de juego, donde cuesta mantener el césped natural." },
        ],
      },
      {
        id: "permits",
        heading: "Permisos y aprobación de la HOA",
        blocks: [
          { p: "Una obra exterior puede juntar varios oficios: concreto, estructura, gas, electricidad y plomería. Nosotros gestionamos los permisos y programamos las inspecciones como parte del trabajo. La plomería y la electricidad las hacen contratistas con licencia en esos oficios, como exige la ley de la Florida. Nuestra [guía de permisos](/guides/remodeling-permits) explica cómo funcionan los permisos y las inspecciones en Miami-Dade, Broward y Palm Beach." },
          { p: "Si su casa está en una comunidad con asociación de propietarios (HOA), puede que la asociación tenga que aprobar los cambios del patio antes de empezar. Pregunte pronto, porque su revisión puede tardar más que el permiso." },
        ],
      },
      {
        id: "during",
        heading: "Qué pasa en su casa durante la obra",
        blocks: [
          {
            ul: [
              "**Acceso.** El equipo y los materiales entran por el lateral de la casa o por la entrada de autos. Si hay que quitar un tramo de cerca, pida que la cotización lo diga e incluya volver a ponerlo.",
              "**Orden.** Primero va lo que queda bajo tierra: gas, conductos eléctricos, agua y desagües. Después la losa o los adoquines, luego las estructuras y al final las encimeras, los equipos y los acabados.",
              "**Riego y plantas.** Puede que haya que mover o cambiar tuberías de riego y plantas en el área de trabajo. Señálelas en la primera visita para que entren en la cotización.",
              "**Mascotas y niños.** El área de trabajo es una obra. Manténgalos fuera mientras la cuadrilla trabaja.",
            ],
          },
        ],
      },
      {
        id: "problems",
        heading: "Qué puede salir mal y cómo prepararse",
        blocks: [
          { p: "**Una conexión olvidada.** Añadir una línea de gas o un circuito cuando los adoquines ya están puestos obliga a levantarlos. Haga una lista de todos los equipos antes de cerrar el diseño." },
          { p: "**Agua donde no debe ir.** Las losas y los adoquines nuevos cambian por dónde corre la lluvia. La pendiente y el drenaje tienen que estar en el plan para que el agua se aleje de la casa." },
          { p: "**Trabajo tapado antes de tiempo.** Lo que lleva permiso tiene que quedar a la vista hasta que el inspector lo apruebe. Taparlo antes puede obligar a abrirlo otra vez." },
        ],
      },
      {
        id: "cost",
        heading: "Cuánto cuesta una cocina exterior",
        blocks: [
          { p: "El costo depende del tamaño del espacio, de los equipos, de las estructuras y de cuánto trabajo bajo tierra necesita el terreno. [Envíenos su proyecto](/contact) con fotos del patio y una idea general de lo que quiere construir. Con eso basta para empezar." },
        ],
      },
    ],
    faqHeading: "Preguntas sobre cocinas exteriores",
    faqs: [
      {
        q: "¿Una summer kitchen es lo mismo que una cocina exterior?",
        a: "Sí. En el sur de la Florida los dos nombres describen un área para cocinar construida fuera de la casa, normalmente con parrilla, encimera y almacenamiento.",
      },
      {
        q: "¿Necesito un permiso para una cocina exterior o una pérgola?",
        a: "Cuente con uno. Miami-Dade incluye las pérgolas entre los proyectos que necesitan permiso, y los trabajos de electricidad, plomería y gas también lo necesitan. El departamento de construcción de su ciudad o condado decide qué exige su proyecto. Nuestra [guía de permisos](/guides/remodeling-permits) explica las reglas generales.",
      },
      {
        q: "¿Qué debo elegir primero?",
        a: "Los electrodomésticos. Su tamaño fija la encimera, y lo que necesitan de electricidad, agua y gas define el trabajo bajo tierra, que es lo primero que se construye.",
      },
      {
        q: "¿Pueden hacer la cocina, la pérgola y el césped juntos?",
        a: "Sí. Van en un solo contrato, de modo que lo que va bajo tierra, el pavimento y las estructuras se planifican en el orden correcto.",
      },
    ],
  },
};

export const permitsGuide: Guide = {
  slug: "remodeling-permits",
  name: "Guía de permisos de remodelación",
  title: "Permisos de remodelación en el sur de la Florida",
  description:
    "Qué obras necesitan permiso de Miami a West Palm Beach, quién lo solicita, el Notice of Commencement, las inspecciones y cómo comprobar una licencia.",
  heading: "Permisos de remodelación en Miami-Dade, Broward y Palm Beach",
  lead: [
    "En el sur de la Florida, la mayoría de las remodelaciones necesitan permiso, y una obra grande suele necesitar varios. Esta guía explica qué trabajos lo necesitan, quién lo solicita, qué es el Notice of Commencement, qué inspecciones esperar y cómo comprobar la licencia de un contratista.",
    "Las reglas cambian y cada departamento de construcción las aplica a su manera. Use esta página para preparar sus preguntas y confirme los detalles de su dirección con el departamento que aparece al final.",
  ],
  reviewed: "Última revisión: 21 de diciembre de 2026",
  published: "2026-12-21",
  modified: "2026-12-21",
  sections: [
    {
      id: "why",
      heading: "Por qué importan los permisos",
      blocks: [
        { p: "La ley de la Florida prohíbe construir, modificar, reparar o demoler un edificio sin obtener antes un permiso, salvo que el trabajo esté exento (sección 553.79, Florida Statutes). Con el permiso, el departamento de construcción comprueba que la obra cumple el Código de Construcción de la Florida." },
        { p: "**El 31 de diciembre de 2026 entra en vigor una edición nueva del código.** La edición vigente el día en que se presenta la solicitud rige la obra durante toda la vida del permiso (sección 553.73). Las solicitudes presentadas desde el 31 de diciembre de 2026 siguen la 9.ª edición (2026). Las anteriores siguen la 8.ª edición (2023)." },
        { p: "Para usted, un permiso hace tres cosas prácticas:" },
        {
          ul: [
            "Un inspector ve el trabajo antes de que lo tapen el drywall, los azulejos o el estuco.",
            "La obra terminada queda en el registro público, y eso cuenta cuando vende, refinancia o presenta un reclamo al seguro.",
            "Evita multas. West Palm Beach, por ejemplo, cobra cuatro veces la tarifa normal por legalizar un trabajo hecho sin permiso.",
          ],
        },
      ],
    },
    {
      id: "what-needs-one",
      heading: "Qué trabajos de remodelación necesitan permiso",
      blocks: [
        { p: "En la remodelación habitual de una casa, cuente con un permiso para:" },
        {
          ul: [
            "**Electricidad:** circuitos nuevos, mover tomas o luces, un panel nuevo.",
            "**Plomería:** mover un fregadero, inodoro, ducha o bañera, tuberías nuevas de agua o desagüe, un calentador de agua.",
            "**Climatización y gas:** cambio de aire acondicionado, ductos nuevos, una estufa o una línea de gas.",
            "**Estructura:** quitar o cortar una pared o una viga, huecos nuevos, ampliaciones.",
            "**Puertas exteriores y ventanas:** West Palm Beach exige permiso para cambiarlas y Miami-Dade las incluye en su lista.",
            "**Estructuras exteriores:** Miami-Dade también incluye pérgolas, glorietas, cobertizos y cercas.",
          ],
        },
        { p: "La remodelación completa de una [cocina](/services/kitchen) o de un [baño](/services/bathroom) casi siempre lleva electricidad y plomería, así que cuente con un permiso aunque no cambie la distribución. Una [cocina exterior](/services/outdoor-living) suele añadir gas y una estructura." },
        { h3: "Qué puede no necesitar permiso" },
        { p: "En West Palm Beach, pintar y cambiar el piso de una casa no necesita permiso. Cambiar el piso de un condominio o apartamento sí." },
        { p: "Desde el 1 de julio de 2026, la ley de la Florida también exime algunos trabajos pequeños, de menos de $7,500, en viviendas unifamiliares. La exención no cubre electricidad, plomería, estructura, climatización ni gas, ni propiedades en zonas de riesgo de inundación. No se puede dividir una obra para quedar por debajo del límite, y usted o su contratista deben pedir la exención por escrito (sección 553.79(1)(g))." },
        { p: "Si tiene dudas, llame al departamento antes de empezar." },
        { h3: "Aprobación de la HOA o del condominio" },
        { p: "Algunas asociaciones revisan los cambios exteriores en comunidades de casas, y los condominios suelen tener su propio proceso. Pida las reglas pronto, porque su revisión puede tardar más que el permiso." },
      ],
    },
    {
      id: "who-applies",
      heading: "Quién solicita el permiso",
      blocks: [
        { p: "En una obra contratada, normalmente lo solicita el contratista con licencia. En Miami-Dade, la mayoría de los trabajos exige que un contratista con licencia solicite el permiso y haga la obra, y el propietario también firma la solicitud." },
        { p: "La Florida también permite permisos de propietario constructor (owner-builder) en su propia casa (sección 489.103(7)). En ese caso usted actúa como su propio contratista, supervisa la obra en persona y se presenta a firmar la solicitud. Si vende o alquila la casa en el año siguiente a terminar, la ley supone que la construyó para vender o alquilar, algo que la exención no cubre. El departamento le entrega una declaración con estas obligaciones. Léala antes de elegir esta vía." },
        { p: "Los proyectos complejos necesitan planos. Miami-Dade indica que puede tener que prepararlos, firmarlos y sellarlos un arquitecto o ingeniero con licencia. Los cambios de estructura y las ampliaciones son los casos habituales." },
      ],
    },
    {
      id: "notice-of-commencement",
      heading: "El Notice of Commencement",
      blocks: [
        { p: "El Notice of Commencement (NOC, aviso de inicio de obra) es un formulario corto que se registra en la oficina del secretario del condado e informa a subcontratistas y proveedores de quiénes son el propietario y el contratista. Forma parte de la ley de gravámenes de construcción de la Florida y ayuda a que usted no pague dos veces por el mismo trabajo." },
        { p: "Verá dos cifras, que salen de secciones distintas de la ley:" },
        {
          ul: [
            "**$2,500.** Un contrato de $2,500 o menos está exento de casi toda la ley de gravámenes, incluido el NOC (sección 713.02(5)).",
            "**$5,000.** Si el contrato supera los $5,000, el departamento de construcción también necesita una copia del NOC registrado antes de la primera inspección (sección 713.135). Reparar o cambiar un sistema existente de calefacción o aire acondicionado por menos de $15,000 está exento de este paso.",
          ],
        },
        { p: "Lo que conviene saber del formulario (sección 713.13):" },
        {
          ul: [
            "Se registra antes de empezar la obra y se coloca una copia en el lugar de trabajo.",
            "Vence un año después de registrarlo, salvo que el formulario indique otra fecha.",
            "Pierde su efecto si la obra no empieza en los 90 días siguientes al registro.",
            "Miami-Dade exige un NOC distinto para cada permiso.",
          ],
        },
        { p: "Pregunte a su contratista quién lo prepara y lo registra. Dos hábitos le protegen: no pague nada después de que venza el NOC, y pida una renuncia de gravamen (lien waiver) al contratista, y a los subcontratistas y proveedores principales, cada vez que pague." },
      ],
    },
    {
      id: "inspections",
      heading: "Inspecciones: qué esperar",
      blocks: [
        { p: "La obra con permiso se inspecciona por etapas y tiene que quedar a la vista hasta que se aprueba cada una. En la remodelación de una casa, las habituales son:" },
        {
          ul: [
            "**Rough-in** de electricidad, plomería y climatización, antes de cerrar paredes y techos.",
            "**Estructura (framing),** cuando cambian paredes o huecos.",
            "**Cimentación, revestimiento y techo** en ampliaciones y obra exterior.",
            "**Final** de cada oficio y del permiso de construcción, cuando la obra está terminada.",
          ],
        },
        { p: "Un rough-in que no pasa retrasa a todos los oficios que vienen después. Pregunte a su contratista quién programa las inspecciones y quién recibirá al inspector." },
        { h3: "Cuánto tarda el permiso" },
        { p: "La ley estatal fija plazos desde que la solicitud está completa (sección 553.792). Para trabajos de menos de $15,000 en una casa unifamiliar existente, el departamento tiene 5 días hábiles. En casas de menos de 7,500 pies cuadrados, el límite para otros permisos residenciales es de 30 días hábiles. Con una solicitud incompleta, el plazo no empieza a contar." },
        { p: "West Palm Beach dice que un permiso de remodelación residencial puede salir en unas tres semanas si los documentos cumplen el código. Pregunte a su departamento cuánto está tardando ahora." },
      ],
    },
    {
      id: "license",
      heading: "Cómo comprobar la licencia de un contratista",
      blocks: [
        { p: "En la Florida, las licencias de contratista las da el Departamento de Regulación Comercial y Profesional (DBPR). Puede buscar cualquier licencia por nombre o número en [myfloridalicense.com](https://www.myfloridalicense.com/wl11.asp?mode=0). Dos términos ayudan a leer el resultado:" },
        {
          ul: [
            "Un contratista **certificado (certified)** puede trabajar en cualquier ciudad o condado de la Florida. Uno **registrado (registered)** solo puede trabajar en las zonas donde se registró (sección 489.105).",
            "Un **contratista general** cubre proyectos como ampliaciones, cambios de estructura y remodelaciones completas. La electricidad, la plomería, la climatización, los techos y la mayor parte del trabajo de piscinas deben ir a contratistas con licencia en esos oficios, salvo que el contratista general también la tenga (sección 489.113(3)).",
          ],
        },
        { p: "Confirme que la empresa de su contrato aparece en la licencia, como titular o como nombre comercial (DBA), y que la licencia está vigente. Pida los certificados de seguro de responsabilidad civil y de compensación laboral." },
        { p: "Florida Green Improvements es un contratista general certificado de la Florida, con licencia CGC1529180. Puede buscarla por ese número." },
      ],
    },
    {
      id: "departments",
      heading: "Departamentos de construcción por zona",
      blocks: [
        { p: "Su permiso va al departamento que cubre la dirección de la propiedad. Dentro de una ciudad suele ser el de la ciudad. En las zonas no incorporadas, el del condado." },
        { h3: "Condado de Miami-Dade" },
        {
          ul: [
            "[Condado de Miami-Dade](https://www.miamidade.gov/global/economy/building/homeowners-general-permit-info.page), para zonas no incorporadas. Si su número de folio no empieza por 30, su ciudad tiene su propio departamento.",
            "[Ciudad de Miami](https://www.miami.gov/My-Government/Departments/Building/Residential-Permit-Guide), guía de permisos residenciales.",
            "[North Miami Beach](https://www.citynmb.com/156/Building-Permits).",
          ],
        },
        { h3: "Condado de Broward" },
        {
          ul: [
            "[Condado de Broward](https://www.broward.org/Building), Building Code Division.",
            "[Fort Lauderdale](https://www.fortlauderdale.gov/Government/Departments/Development-Services/Permitting-Services), solicitudes en LauderBuild.",
          ],
        },
        { h3: "Condado de Palm Beach" },
        {
          ul: [
            "[Condado de Palm Beach](https://discover.pbc.gov/pzb/building/Pages/Permit-Center.aspx), para zonas no incorporadas, solicitudes en ePZB.",
            "[Boca Raton](https://www.myboca.us/157/Building-Permits-and-Inspections).",
            "[West Palm Beach](https://www.wpb.org/Departments/Development-Services/Building-Division/Permits-FAQ), preguntas y respuestas sobre permisos.",
          ],
        },
        { p: "Para otras ciudades, busque el nombre de la ciudad más “building department” y use el sitio oficial." },
      ],
    },
  ],
  faqHeading: "Preguntas sobre permisos",
  faqs: [
    {
      q: "¿Necesito un permiso para remodelar mi cocina en el sur de la Florida?",
      a: "Casi siempre. La remodelación de una cocina suele llevar electricidad y plomería. Si solo va a pintar, puede que no lo necesite, pero consulte con su departamento de construcción.",
    },
    {
      q: "¿Quién saca el permiso, yo o el contratista?",
      a: "En una obra contratada, normalmente lo solicita el contratista con licencia, y puede que usted tenga que firmar la solicitud como propietario. Puede sacar un permiso de owner-builder para su propia casa, pero entonces asume las responsabilidades del contratista.",
    },
    {
      q: "¿Qué es un Notice of Commencement y necesito uno?",
      a: "Es un formulario que se registra en la oficina del secretario del condado antes de empezar, según la ley de gravámenes de la Florida. Los contratos de $2,500 o menos están exentos. Si el contrato supera los $5,000, el departamento de construcción también necesita una copia antes de la primera inspección.",
    },
    {
      q: "¿Qué pasa si se hizo un trabajo sin permiso?",
      a: "Puede que tenga que legalizarlo después, abrir paredes para la inspección, pagar multas o deshacer el trabajo. También puede complicar la venta o el refinanciamiento de la casa.",
    },
    {
      q: "¿Me afecta el nuevo código de construcción?",
      a: "Depende de la fecha de su solicitud. Las presentadas desde el 31 de diciembre de 2026 siguen la 9.ª edición (2026) del Código de Construcción de la Florida. Si la presentó antes, la edición anterior se mantiene durante toda la vida de su permiso.",
    },
  ],
};
