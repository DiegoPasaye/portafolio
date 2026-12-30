// Single source of truth for portfolio content. Same information as the original site.

export const profile = {
  name: 'Diego Pasaye',
  role: 'Desarrollador Full Stack',
  tagline: 'Construyo productos web reales con React, Next.js, TypeScript, Python e inteligencia artificial.',
  email: 'pasayealvarado@gmail.com',
  location: 'Morelia, México · Remote-friendly',
}

export const navLinks = [
  { id: 'presentation', label: 'INICIO' },
  { id: 'aboutMe', label: 'SOBRE MÍ' },
  { id: 'projects', label: 'PROYECTOS' },
  { id: 'experience', label: 'EXPERIENCIA' },
  { id: 'contact', label: 'CONTACTO' },
]

export const socials = [
  { href: 'https://github.com/DiegoPasaye', icon: '/github.svg', label: 'GitHub' },
  { href: 'https://www.linkedin.com/in/diegopasaye/', icon: '/linkedin.svg', label: 'LinkedIn' },
  { href: 'mailto:pasayealvarado@gmail.com?subject=Hola%20te%20contacto%20por%20tu%20portafolio', icon: '/gmail.svg', label: 'Email' },
]

export const stats = [
  { value: 5, suffix: '', label: 'PROYECTOS DESTACADOS' },
  { value: 3, suffix: '', label: 'SECTORES' },
  { value: 23, suffix: '', label: 'MESES DE EXPERIENCIA' },
]

export const skills = [
  { group: 'FRONTEND', items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Angular', 'HTML/CSS', 'Tailwind CSS', 'Bootstrap'] },
  { group: 'BACKEND', items: ['Python', 'FastAPI', 'Node.js', 'Express', 'APIs REST', 'Java', 'Spring Boot (básico)'] },
  { group: 'BASES DE DATOS', items: ['MySQL', 'MongoDB', 'SQLite'] },
  { group: 'HERRAMIENTAS', items: ['Git', 'GitHub', 'Bitbucket', 'Vercel', 'Cloudflare', 'Figma'] },
]

export type ProjectSlug =
  | 'licitacionesia'
  | 'donofertas'
  | 'barberdeck'
  | 'nakawe'
  | 'pladiermo'
  | 'cumicsa'
  | 'mia-bistro'
  | 'nomatech'
  | 'polymarket-bot'

export type ProjectSection = {
  title: string
  items?: Array<{ heading: string; description: string }>
  paragraphs?: string[]
}

export type Project = {
  slug: ProjectSlug
  name: string
  headline?: string
  image: string
  summary: string
  seoTitle: string
  seoDescription: string
  keyPhrases: string[]
  overview: string[]
  sections?: ProjectSection[]
  facts?: Array<[label: string, value: string]>
  role: string
  roleDetails?: string[]
  tools: string[]
  applicationSubCategory?: string
  publisher?: string
  features?: string[]
  faqs: Array<{ question: string; answer: string }>
  demo?: string
}

export const projects: Project[] = [
  {
    slug: 'licitacionesia',
    name: 'LicitacionesIA',
    headline: 'Automatización de licitaciones públicas',
    image: '/licitacionesiaProject.png',
    summary:
      'Plataforma y software de automatización para preparar licitaciones de obra pública en México, estructurando documentos económicos, técnicos y legales en un flujo ágil y auditable.',
    seoTitle: 'LicitacionesIA: software para licitaciones | Diego Pasaye',
    seoDescription:
      'Caso de estudio de LicitacionesIA: software para licitaciones de obra pública en México, con precios unitarios (APU), FASAR y anexos técnicos y legales.',
    keyPhrases: [
      'automatización de licitaciones',
      'software para licitaciones',
      'licitaciones de obra pública',
      'automatización de licitaciones públicas',
      'análisis de precios unitarios',
      'FASAR y costos horarios',
      'preparación documental de licitaciones',
      'Compras MX licitaciones',
    ],
    publisher: 'NoMaTech',
    applicationSubCategory:
      'Software de preparación y automatización documental de licitaciones de obra pública',
    features: [
      'Económico: Análisis de precios unitarios (APU), cálculo de FASAR, costos horarios de maquinaria, costos indirectos, financiamiento, utilidad y presupuesto general de obra.',
      'Técnico: Planeación de obra, programas calendarizados de personal y maquinaria, acreditación de experiencia técnica y relación de contratos.',
      'Legal: Centralización de actas constitutivas, poderes notariales, constancias de situación fiscal y convenios de participación conjunta.',
      'Carga y OCR: Extracción estructurada de convocatorias, bases de licitación y catálogos de conceptos con Azure Document Intelligence.',
      'Estructuración: Normalización de datos en esquemas estructurados para evitar la doble captura y mantener trazabilidad.',
      'Prepara: Generación programática de anexos oficiales en formatos PDF y hojas de cálculo Excel por código.',
      'Valida: Sistema de revisión previa con la regla central: la automatización prepara, el equipo profesional valida.',
    ],
    overview: [
      'LicitacionesIA es una plataforma y solución de software diseñada para digitalizar, centralizar y automatizar la preparación documental de licitaciones de obra pública en México.',
      'En el sector de la construcción e infraestructura pública, preparar una propuesta para convocatorias de dependencias oficiales exige coordinar expedientes de cientos de páginas, múltiples anexos técnicos, económicos y legales con plazos estrictos y un margen de error nulo. Un anexo incompleto o un fallo en los formatos oficiales implica la descalificación inmediata en Compras MX.',
      'LicitacionesIA transforma el proceso tradicional manual en un flujo estructurado y trazable que reduce tareas repetitivas de captura, garantiza consistencia matemática en los cálculos y permite al equipo enfocarse en la revisión estratégica antes de presentar la oferta.',
    ],
    sections: [
      {
        title: 'Módulos principales del sistema',
        items: [
          {
            heading: 'Módulo Económico',
            description:
              'Automatización y estructuración de análisis de precios unitarios (APU), cálculo de Factor de Salario Real (FASAR), costos horarios de maquinaria y equipo, factores de sobrecosto (indirectos, financiamiento y utilidad) y presupuesto maestro de obra.',
          },
          {
            heading: 'Módulo Técnico',
            description:
              'Organización de programas calendarizados de ejecución de obra, programas de utilización de personal y maquinaria, acreditación de experiencia técnica del personal propuesto y relación de contratos en vigor.',
          },
          {
            heading: 'Módulo Legal y Administrativo',
            description:
              'Centralización de datos corporativos de la empresa constructora, actas constitutivas, poderes notariales, constancias fiscales, cartas de compromiso y anexos de participación conjunta.',
          },
        ],
      },
      {
        title: 'Flujo de automatización documental (Pipeline)',
        items: [
          {
            heading: '1. Carga y OCR Inteligente',
            description:
              'Extracción automatizada de convocatorias, bases y catálogos extensos mediante Azure Document Intelligence, reconociendo partidas, unidades y especificaciones técnicas.',
          },
          {
            heading: '2. Normalización de Datos',
            description:
              'Estructuración de conceptos en bases de datos relacionales para mantener la trazabilidad entre el catálogo general y cada anexo particular.',
          },
          {
            heading: '3. Generación Programática',
            description:
              'Construcción de entregables y formatos oficiales en Excel y PDF directamente por código, eliminando discrepancias de redondeo y formatos manuales corruptos.',
          },
          {
            heading: '4. Validación Humana Obligatoria',
            description:
              'La plataforma propone y el equipo profesional decide. Todo cálculo, fórmula y entregable cuenta con estados de comprobación obligatorios antes de su exportación definitiva.',
          },
        ],
      },
      {
        title: 'Compatibilidad y normatividad en México',
        paragraphs: [
          'LicitacionesIA está adaptada a los requerimientos de la Ley de Obras Públicas y Servicios Relacionados con las Mismas en México y contempla lineamientos de dependencias gubernamentales federales y estatales como CONAGUA, CAPUFE, SICT, SEDATU, CFE e IMSS.',
          'Las plantillas y estructuras documentales aseguran coherencia con los formatos exigidos en las licitaciones públicas y licitaciones simplificadas presentadas a través de Compras MX.',
        ],
      },
      {
        title: 'Arquitectura técnica e ingeniería',
        items: [
          {
            heading: 'Frontend Interactivo (Next.js & TypeScript)',
            description:
              'Interfaz responsiva y de alta densidad de información construida con React, Next.js y TypeScript para visualización y edición fluida de catálogos con cientos de partidas.',
          },
          {
            heading: 'Backend y Orquestación (Python & FastAPI)',
            description:
              'Servicios backend en Python y FastAPI con SQLAlchemy, preparados para procesamiento numérico pesado, generación de matrices y extracción de texto.',
          },
          {
            heading: 'Tiempo Real con WebSockets',
            description:
              'Canales de comunicación en tiempo real que informan al usuario sobre el progreso de procesamiento y análisis de documentos voluminosos sin congelar la interfaz.',
          },
        ],
      },
    ],
    facts: [
      ['Etapa', 'Nov. 2025 — Nov. 2026, en Cumicsa Construcciones'],
      ['Equipo', 'Dos ingenieros'],
    ],
    role: 'Desarrollo Full Stack en equipo (junto a Carlos Guijosa en NoMaTech).',
    roleDetails: [
      'Co-diseño y arquitectura de la solución full-stack y modelo de datos para expedientes de licitación.',
      'Desarrollo frontend en React, Next.js y TypeScript para la navegación interactiva de expedientes, matrices de precios y control de estados.',
      'Implementación e integración de endpoints en FastAPI para la manipulación y extracción de datos de licitaciones.',
      'Optimización del rendimiento de la interfaz para manejar grandes volúmenes de partidas sin pérdida de fluidez.',
    ],
    tools: ['React', 'Next.js', 'TypeScript', 'Python', 'FastAPI', 'SQLAlchemy', 'Azure Document Intelligence', 'WebSockets'],
    faqs: [
      {
        question: '¿Qué es LicitacionesIA y para qué sirve?',
        answer:
          'LicitacionesIA es una plataforma de software diseñada para centralizar, estructurar y automatizar la preparación documental de licitaciones de obra pública en México, abarcando propuestas económicas, técnicas y legales.',
      },
      {
        question: '¿LicitacionesIA reemplaza a los analistas de precios unitarios o al equipo técnico?',
        answer:
          'No. La regla central de LicitacionesIA es que la automatización prepara y el equipo profesional valida. El software elimina la fricción operativa y los errores de transcripción manual, pero cada cálculo y entregable requiere comprobación humana.',
      },
      {
        question: '¿Qué dependencias públicas y modalidades contempla el software?',
        answer:
          'Está preparado para modalidades a precio unitario, precio alzado y mixtas, con plantillas adaptadas para dependencias mexicanas como CONAGUA, CAPUFE, SICT, SEDATU, CFE e IMSS.',
      },
      {
        question: '¿Cómo apoya la automatización en el análisis de precios unitarios y FASAR?',
        answer:
          'El módulo económico centraliza insumos, costos horarios de maquinaria, factores de salario real (FASAR) y porcentajes de sobrecosto (indirectos, financiamiento y utilidad), propagando cualquier ajuste a todos los anexos del presupuesto de forma automática.',
      },
      {
        question: '¿Qué tecnologías se utilizaron en el desarrollo de LicitacionesIA?',
        answer:
          'El stack de ingeniería incluye Next.js, React, TypeScript, Python, FastAPI, SQLAlchemy, Azure Document Intelligence para OCR y WebSockets para actualización de progreso en tiempo real.',
      },
      {
        question: '¿Cuál fue la participación de Diego Pasaye en LicitacionesIA?',
        answer:
          'Diego Pasaye participó como desarrollador Full Stack en un equipo de dos ingenieros (junto a Carlos Guijosa en NoMaTech), desarrollando las interfaces web interactivas, la integración de APIs en FastAPI y la optimización del flujo documental.',
      },
    ],
    demo: 'https://licitacionesia.nomatech.dev',
  },
  {
    slug: 'donofertas',
    name: 'DonOfertas',
    headline: 'Cupones e historial de precios de Mercado Libre',
    image: '/donofertasProject.png',
    summary:
      'Sitio que muestra qué cupones de Mercado Libre México aplican a un producto, guarda su historial de precios y avisa por correo cuando baja.',
    seoTitle: 'DonOfertas: cupones e historial de precios | Diego Pasaye',
    seoDescription:
      'Caso de estudio de DonOfertas: buscador de cupones, historial de precios y alertas de Mercado Libre México con React, TypeScript, Node.js y Cloudflare.',
    keyPhrases: [
      'cupones de Mercado Libre México',
      'historial de precios',
      'alertas de precio por correo',
      'integración con la API de Mercado Libre',
    ],
    applicationSubCategory: 'Comparador de cupones y precios',
    features: [
      'Consulta de cupones aplicables a partir del link o ID de un producto.',
      'Historial de precios con gráfica por producto.',
      'Alertas por correo cuando baja el precio de un producto guardado.',
      'Catálogo de perfumes comparados entre tiendas revisadas.',
    ],
    overview: [
      'DonOfertas es un sitio independiente que reúne los cupones vigentes de Mercado Libre México y los cruza con el producto que la persona quiere comprar.',
      'La mayoría de los cupones son de una sola tienda o piden compra mínima, así que es difícil saber cuál sirve. Al pegar un link, el sitio compara tienda, vendedor, monto mínimo y vigencia, y muestra los que aplican.',
      'Está en línea desde diciembre de 2026 y a finales de ese mes su buscador cubría más de 60,000 productos y más de 6,000 perfumes. Es gratuito y se financia con el programa de afiliados de Mercado Libre.',
    ],
    sections: [
      {
        title: 'Arquitectura y decisiones técnicas',
        items: [
          {
            heading: 'Páginas estáticas y de producto',
            description:
              'Las guías y listados se generan como HTML estático. Las páginas de producto cambian cada hora, por eso un Cloudflare Worker las entrega con el precio y el historial ya escritos en el HTML.',
          },
          {
            heading: 'Integración con Mercado Libre',
            description:
              'Backend en Node.js y Express con OAuth 2.0, caché, reintentos y límite de peticiones para respetar el ritmo de la API oficial.',
          },
          {
            heading: 'Procesos programados',
            description:
              'Tareas separadas actualizan ofertas, cupones, catálogo y precios, para que la falla de una no detenga a las demás.',
          },
          {
            heading: 'Cuentas y alertas',
            description:
              'Cuentas, sesiones y listas en SQLite. Las alertas solo llegan a correos confirmados, agrupan las bajas y evitan repetir avisos.',
          },
        ],
      },
    ],
    facts: [
      ['Etapa', 'Desde diciembre de 2026, en línea'],
      ['Equipo', 'Proyecto individual'],
    ],
    role: 'Desarrollo Full Stack individual.',
    roleDetails: [
      'Interfaz en React, TypeScript y Tailwind CSS.',
      'API, integración con Mercado Libre y procesos programados en Node.js.',
      'Despliegue en Cloudflare y posicionamiento técnico del sitio.',
    ],
    tools: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Node.js', 'Express', 'SQLite', 'Cloudflare Workers'],
    faqs: [
      {
        question: '¿Qué es DonOfertas?',
        answer:
          'DonOfertas es un sitio mexicano independiente que reúne cupones vigentes de Mercado Libre México, guarda historial de precios y avisa por correo cuando un producto baja. No es una tienda ni forma parte de Mercado Libre.',
      },
      {
        question: '¿Qué tecnologías usa DonOfertas?',
        answer:
          'React, TypeScript, Tailwind CSS y Vite en la interfaz; Node.js, Express y SQLite en el backend; y Cloudflare Workers para entregar las páginas de producto.',
      },
      {
        question: '¿Cuál fue la participación de Diego Pasaye en DonOfertas?',
        answer: 'Diego Pasaye desarrolló el proyecto de forma individual: interfaz, API, integración con Mercado Libre y despliegue.',
      },
    ],
    demo: 'https://donofertas.com',
  },
  {
    slug: 'barberdeck',
    name: 'BarberDeck',
    image: '/barberdeckProject.png',
    summary:
      'Plataforma de automatización para barberías con panel de gestión y asistente de inteligencia artificial integrado a WhatsApp para agenda, recordatorios y seguimiento operativo.',
    seoTitle: 'BarberDeck: automatización para barberías con IA | Diego Pasaye',
    seoDescription:
      'Caso de estudio de BarberDeck: plataforma SaaS para automatizar consultas, disponibilidad, citas y recordatorios de barberías con IA y WhatsApp.',
    keyPhrases: [
      'automatización para barberías',
      'asistente de IA para WhatsApp',
      'agenda y recordatorios para barberías',
      'SaaS para barberías',
    ],
    overview: [
      'BarberDeck es una plataforma de automatización para barberías que combina un panel web de gestión con un asistente de inteligencia artificial integrado a WhatsApp.',
      'Permite responder consultas, consultar disponibilidad, agendar y reprogramar citas, enviar recordatorios automáticos y facilitar el seguimiento de la operación del negocio.',
    ],
    role: 'Desarrollo de producto web y automatización.',
    tools: ['SaaS', 'IA', 'WhatsApp'],
    faqs: [
      {
        question: '¿Qué es BarberDeck?',
        answer:
          'BarberDeck es una plataforma de automatización para barberías que combina un panel web de gestión con un asistente de inteligencia artificial integrado a WhatsApp.',
      },
      {
        question: '¿Qué tareas automatiza BarberDeck?',
        answer:
          'Permite responder consultas, consultar disponibilidad, agendar y reprogramar citas, enviar recordatorios automáticos y facilitar el seguimiento de la operación del negocio.',
      },
      {
        question: '¿Cuál fue la participación de Diego Pasaye en BarberDeck?',
        answer: 'Diego Pasaye participó en el desarrollo de producto web y automatización.',
      },
    ],
    demo: 'https://www.barberdeck.com/',
  },
  {
    slug: 'nakawe',
    name: 'Nakawé',
    image: '/nakaweProject.png',
    summary:
      'Plataforma de comercio electrónico desarrollada en equipo para exhibir productos artesanales y facilitar su comercialización a nivel nacional.',
    seoTitle: 'Nakawé: e-commerce de artesanías mexicanas | Diego Pasaye',
    seoDescription:
      'Caso de estudio de Nakawé: plataforma de e-commerce desarrollada en equipo para exhibir productos artesanales y conectar comunidades con compradores.',
    keyPhrases: [
      'e-commerce de artesanías mexicanas',
      'desarrollo full stack para e-commerce',
      'plataforma para fundación mexicana',
      'comercio justo y artesanías',
    ],
    overview: [
      'Participé en el desarrollo Full Stack de Nakawé, una plataforma web para una fundación mexicana enfocada en la preservación de tradiciones artesanales, sostenibilidad y desarrollo de comunidades.',
      'El proyecto incluye una experiencia de e-commerce para presentar y comercializar piezas artesanales, junto con funcionalidades para explorar colecciones, productos y el trabajo de las comunidades.',
      'Trabajé en frontend y backend: colecciones y productos, flujo de compra, procesamiento de pagos y gestión de envíos.',
    ],
    facts: [
      ['Etapa', 'Jun. 2025 — Nov. 2025, en Fundación Nakawé'],
      ['Equipo', 'Dos desarrolladores full stack'],
    ],
    role: 'Desarrollo Full Stack en un equipo de dos desarrolladores.',
    roleDetails: [
      'Colecciones y catálogo de productos.',
      'Flujo de compra y procesamiento de pagos.',
      'Gestión de envíos.',
    ],
    tools: ['React', 'Next.js', 'E-commerce'],
    faqs: [
      {
        question: '¿Qué es Nakawé?',
        answer:
          'Nakawé es una plataforma web para una fundación mexicana enfocada en la preservación de tradiciones artesanales, sostenibilidad y desarrollo de comunidades.',
      },
      {
        question: '¿Qué incluye la plataforma Nakawé?',
        answer:
          'Incluye una experiencia de e-commerce para presentar y comercializar piezas artesanales, junto con contenidos sobre colecciones, productos y comunidades.',
      },
      {
        question: '¿Cuál fue la participación de Diego Pasaye en Nakawé?',
        answer:
          'Diego Pasaye fue desarrollador Full Stack en un equipo de dos: trabajó en colecciones y productos, flujo de compra, procesamiento de pagos y gestión de envíos.',
      },
    ],
    demo: 'https://nakawe.vercel.app',
  },
  {
    slug: 'pladiermo',
    name: 'Pladiermo',
    image: '/pladiermoProject.jpeg',
    summary:
      'Plataforma Digital de Entrega-Recepción para el Municipio de Morelia. Participé en el desarrollo frontend de interfaces, formularios y recorridos de usuario para digitalizar procesos y actas de entrega-recepción.',
    seoTitle: 'Pladiermo: entrega-recepción digital en Morelia | Diego Pasaye',
    seoDescription:
      'Caso de estudio de Pladiermo: plataforma institucional para digitalizar los procesos y actas de entrega-recepción del Municipio de Morelia.',
    keyPhrases: [
      'plataforma de entrega-recepción digital',
      'gobierno digital en Morelia',
      'desarrollo frontend institucional',
      'digitalización de actas de entrega-recepción',
    ],
    overview: [
      'Pladiermo es una Plataforma Digital de Entrega-Recepción para el Municipio de Morelia.',
      'En un equipo de cuatro desarrolladores, desarrollé con Angular 17 y TypeScript las interfaces, formularios y recorridos de usuario para digitalizar procesos y actas de entrega-recepción.',
    ],
    facts: [
      ['Etapa', 'Mar. 2024 — Sept. 2024, en la Contraloría Municipal de Morelia'],
      ['Equipo', 'Cuatro desarrolladores'],
    ],
    role: 'Desarrollo frontend en un equipo de cuatro desarrolladores.',
    tools: ['Angular 17', 'TypeScript', 'Gobierno digital'],
    faqs: [
      {
        question: '¿Qué es Pladiermo?',
        answer: 'Pladiermo es la Plataforma Digital de Entrega-Recepción para el Municipio de Morelia.',
      },
      {
        question: '¿Qué proceso digitaliza Pladiermo?',
        answer:
          'Digitaliza procesos y actas de entrega-recepción mediante interfaces, formularios y recorridos de usuario.',
      },
      {
        question: '¿Cuál fue la participación de Diego Pasaye en Pladiermo?',
        answer:
          'Diego Pasaye fue desarrollador Frontend en un equipo de cuatro: desarrolló interfaces, formularios y recorridos de usuario con Angular 17 y TypeScript.',
      },
    ],
  },
]


export const secondaryCaseStudies: Project[] = [
  {
    slug: 'cumicsa',
    name: 'CUMICSA',
    image: '/cumicsaProject.png',
    summary:
      'Sitio corporativo para una empresa de construcción e infraestructura en Morelia, diseñado para presentar servicios, trayectoria y canales de contacto.',
    seoTitle: 'CUMICSA: sitio web corporativo de construcción | Diego Pasaye',
    seoDescription:
      'Caso de estudio de CUMICSA: desarrollo Full Stack de un sitio corporativo para comunicar servicios de construcción, infraestructura y contacto en Morelia.',
    keyPhrases: [
      'sitio web para constructora',
      'desarrollo Full Stack corporativo',
      'construcción e infraestructura en Morelia',
      'web para empresa constructora',
    ],
    overview: [
      'Participé en el desarrollo Full Stack de CUMICSA, una presencia digital corporativa para una empresa enfocada en construcción e infraestructura en Morelia.',
      'El sitio organiza la comunicación de servicios, trayectoria y puntos de contacto para facilitar la consulta de información institucional por parte de clientes y aliados.',
      'Este proyecto amplía mi experiencia construyendo productos y experiencias web para el sector de la construcción.',
    ],
    role: 'Desarrollo Full Stack.',
    tools: ['Desarrollo Full Stack', 'Sitio corporativo', 'Construcción e infraestructura'],
    faqs: [
      {
        question: '¿Qué es CUMICSA?',
        answer:
          'CUMICSA es una empresa de construcción e infraestructura en Morelia; este caso presenta la participación de Diego Pasaye en el desarrollo Full Stack de su sitio web corporativo.',
      },
      {
        question: '¿Qué comunica el sitio web de CUMICSA?',
        answer:
          'Comunica los servicios, la trayectoria y los canales de contacto de la empresa para presentar su información institucional de forma clara.',
      },
      {
        question: '¿Cuál fue la participación de Diego Pasaye?',
        answer: 'Diego Pasaye participó en el desarrollo Full Stack del sitio corporativo.',
      },
    ],
    demo: 'https://www.cumicsa.com.mx/',
  },
  {
    slug: 'mia-bistro',
    name: 'MIA Bistro Caffé',
    image: '/miaBistroProject.png',
    summary:
      'Sitio web para un bistró mediterráneo en Morelia que reúne propuesta gastronómica, menú, reservaciones, horario y ubicación.',
    seoTitle: 'MIA Bistro Caffé: sitio web gastronómico | Diego Pasaye',
    seoDescription:
      'Caso de estudio de MIA Bistro Caffé: desarrollo Full Stack para una experiencia gastronómica en Morelia con información de menú, reservaciones, horario y ubicación.',
    keyPhrases: [
      'sitio web para restaurante',
      'desarrollo Full Stack gastronómico',
      'reservaciones para restaurante',
      'bistró mediterráneo en Morelia',
    ],
    overview: [
      'Participé en el desarrollo Full Stack de MIA Bistro Caffé, un sitio para comunicar la propuesta de un bistró mediterráneo en Morelia.',
      'La experiencia concentra información útil para visitantes: propuesta gastronómica, menú, opciones de reservación, horario y ubicación.',
      'El proyecto está orientado a que la información clave del negocio sea accesible desde una experiencia web clara y directa.',
    ],
    role: 'Desarrollo Full Stack.',
    tools: ['Desarrollo Full Stack', 'Experiencia gastronómica', 'Reservaciones'],
    faqs: [
      {
        question: '¿Qué es MIA Bistro Caffé?',
        answer:
          'MIA Bistro Caffé es un bistró mediterráneo en Morelia; este caso presenta la participación de Diego Pasaye en el desarrollo Full Stack de su sitio web.',
      },
      {
        question: '¿Qué información ofrece el sitio?',
        answer:
          'El sitio reúne propuesta gastronómica, menú, opciones de reservación, horario y ubicación para visitantes.',
      },
      {
        question: '¿Cuál fue la participación de Diego Pasaye?',
        answer: 'Diego Pasaye participó en el desarrollo Full Stack del sitio.',
      },
    ],
    demo: 'https://mia-bistro.vercel.app/',
  },
  {
    slug: 'nomatech',
    name: 'NoMaTech',
    image: '/nomatechProject.png',
    summary:
      'Sitio corporativo para una firma de software a medida, inteligencia artificial y automatización de procesos en Morelia.',
    seoTitle: 'NoMaTech: sitio corporativo de software e IA | Diego Pasaye',
    seoDescription:
      'Caso de estudio de NoMaTech: desarrollo Full Stack de una presencia corporativa para comunicar software a medida, inteligencia artificial y automatización en Morelia.',
    keyPhrases: [
      'sitio web para empresa de software',
      'software a medida en Morelia',
      'inteligencia artificial y automatización',
      'desarrollo Full Stack corporativo tecnológico',
    ],
    overview: [
      'Participé en el desarrollo Full Stack de NoMaTech, una presencia corporativa orientada a comunicar servicios de software a medida, inteligencia artificial y automatización de procesos.',
      'El sitio articula la oferta de la firma para que empresas interesadas puedan conocer sus áreas de trabajo y establecer contacto.',
      'Este proyecto combina comunicación corporativa, tecnología y una experiencia web enfocada en servicios digitales.',
    ],
    role: 'Desarrollo Full Stack.',
    tools: ['Desarrollo Full Stack', 'Software a medida', 'IA y automatización'],
    faqs: [
      {
        question: '¿Qué es NoMaTech?',
        answer:
          'NoMaTech es una firma de software a medida, inteligencia artificial y automatización en Morelia; este caso presenta la participación de Diego Pasaye en el desarrollo Full Stack de su sitio web.',
      },
      {
        question: '¿Qué comunica el sitio de NoMaTech?',
        answer:
          'Comunica una oferta de software a medida, inteligencia artificial y automatización de procesos para empresas interesadas en servicios digitales.',
      },
      {
        question: '¿Cuál fue la participación de Diego Pasaye?',
        answer: 'Diego Pasaye participó en el desarrollo Full Stack del sitio corporativo.',
      },
    ],
    demo: 'https://www.nomatech.dev/',
  },
  {
    slug: 'polymarket-bot',
    name: 'Polymarket Probability Research Bot',
    image: '/polymarketBotProject.png',
    summary:
      'Sistema de investigación y trading automatizado en Python para mercados de Ethereum de cinco minutos en Polymarket, con datos en tiempo real, modelos probabilísticos, ejecución de órdenes y análisis histórico.',
    seoTitle: 'Bot probabilístico para Polymarket y Ethereum | Diego Pasaye',
    seoDescription:
      'Caso técnico de un sistema en Python para investigar mercados de Ethereum en Polymarket: datos en tiempo real, modelos probabilísticos y backtesting.',
    keyPhrases: [
      'bot probabilístico para Polymarket',
      'trading automatizado de Ethereum',
      'modelos probabilísticos para mercados de predicción',
      'ejecución maker y análisis cuantitativo',
      'backtesting y simulación Monte Carlo',
    ],
    overview: [
      'Desarrollé en Python un sistema de investigación y trading automatizado para mercados de Ethereum de cinco minutos en Polymarket. Integra datos en tiempo real, modelos probabilísticos, ejecución de órdenes y análisis histórico para estudiar estrategias bajo condiciones de mercado.',
      'El trabajo aborda no solo la generación de señales, sino también latencia, liquidez, ejecuciones parciales y cambios de precio entre la decisión y la ejecución.',
      'Incluye feeds de Chainlink, velas de Binance agrupadas en intervalos de cinco segundos y libros de órdenes históricos de Synthesis; un modelo estima probabilidades según volatilidad, distancia al precio de referencia y tiempo restante.',
      'La investigación contempla órdenes límite post-only, seguimiento de órdenes, gestión de posiciones, reconciliación de fills, reconexión de feeds, pruebas automatizadas, backtesting y simulaciones Monte Carlo. El proyecto se encuentra en investigación y desarrollo iterativo: la rentabilidad sostenida es un objetivo de validación, no un resultado garantizado.',
    ],
    role: 'Diseño e implementación individual de investigación y desarrollo cuantitativo.',
    tools: [
      'Python',
      'AsyncIO',
      'HTTPX',
      'WebSockets',
      'APIs REST',
      'Polymarket CLOB',
      'Chainlink',
      'Binance',
      'Supabase/PostgreSQL',
      'pytest',
    ],
    faqs: [
      {
        question: '¿Qué investiga este bot de Polymarket?',
        answer:
          'Investiga estrategias para mercados de Ethereum de cinco minutos mediante datos en tiempo real, modelos probabilísticos, ejecución maker y análisis histórico.',
      },
      {
        question: '¿Qué retos técnicos contempla?',
        answer:
          'Contempla latencia, liquidez, ejecuciones parciales, movimientos de precio entre decisión y ejecución, reconexión de feeds y reconciliación de fills.',
      },
      {
        question: '¿El proyecto garantiza rentabilidad?',
        answer:
          'No. Está en investigación y desarrollo iterativo con pruebas históricas, ejecución simulada y pruebas con capital real; la rentabilidad sostenida sigue siendo un objetivo de validación.',
      },
    ],
  },
]

export const caseStudyProjects = [...projects, ...secondaryCaseStudies]
export const projectSlugs = caseStudyProjects.map((project) => project.slug)

export const subprojects = secondaryCaseStudies.map((project, index) => ({
  id: String(index + projects.length + 1).padStart(2, '0'),
  name: project.name,
  description: project.summary,
  role: project.role,
  href: `/${project.slug}`,
}))

export function getProjectBySlug(slug: string) {
  return caseStudyProjects.find((project) => project.slug === slug)
}

export const experience: Array<{
  time: string
  role: string
  company: string
  highlights: string[]
  tools: string[]
  caseStudy: ProjectSlug
}> = [
  {
    time: 'Nov. 2025 — Nov. 2026',
    role: 'Desarrollador Full Stack',
    company: 'Cumicsa Construcciones S.A. de C.V.',
    highlights: [
      'Co-diseñé la arquitectura y el modelo de datos de LicitacionesIA, software para licitaciones de obra pública, en un equipo de dos ingenieros.',
      'Desarrollé la interfaz interactiva de expedientes, matrices de precios y estados, y optimicé vistas con cientos de partidas.',
      'Integré endpoints para extraer y manipular datos en un producto que procesa convocatorias con OCR, estructura módulos económicos, técnicos y legales, y genera entregables en Excel y PDF.',
    ],
    tools: ['React', 'Next.js', 'TypeScript', 'Python', 'FastAPI', 'SQLAlchemy', 'Azure Document Intelligence', 'WebSockets'],
    caseStudy: 'licitacionesia',
  },
  {
    time: 'Jun. 2025 — Nov. 2025',
    role: 'Desarrollador Full Stack',
    company: 'Fundación Nakawé',
    highlights: [
      'Desarrollé funcionalidades de frontend y backend para un comercio electrónico de artesanías, en un equipo de dos desarrolladores full stack.',
      'Trabajé en colecciones y productos, flujo de compra, procesamiento de pagos y gestión de envíos.',
    ],
    tools: ['React', 'Next.js'],
    caseStudy: 'nakawe',
  },
  {
    time: 'Mar. 2024 — Sept. 2024',
    role: 'Desarrollador Frontend',
    company: 'Contraloría Municipal de Morelia',
    highlights: [
      'Desarrollé interfaces, formularios y recorridos de usuario de Pladiermo para digitalizar procesos y actas de entrega-recepción del Municipio de Morelia.',
      'Trabajé con Angular 17 y TypeScript en un equipo de cuatro desarrolladores.',
    ],
    tools: ['Angular 17', 'TypeScript'],
    caseStudy: 'pladiermo',
  },
]
