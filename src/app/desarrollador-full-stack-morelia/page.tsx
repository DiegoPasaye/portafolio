import RolePage, { roleMetadata, type Role } from '../components/RolePage'

const role: Role = {
  path: '/desarrollador-full-stack-morelia',
  title: 'Desarrollador Full Stack en Morelia | Diego Pasaye',
  description:
    'Desarrollador Full Stack en Morelia, Michoacán: aplicaciones web, APIs, bases de datos y automatización con IA. Next.js, TypeScript, Python y FastAPI.',
  heading: 'Desarrollador Full Stack en Morelia',
  intro: [
    'Soy Diego Pasaye, desarrollador Full Stack en Morelia, Michoacán. Construyo aplicaciones web de principio a fin: la interfaz, la API, la base de datos y el despliegue.',
    'Tengo cerca de dos años de experiencia profesional en proyectos para construcción, comercio electrónico y gobierno. Trabajo con empresas y equipos en Morelia, y en remoto con el resto de México y el extranjero.',
  ],
  facts: [
    ['Ubicación', 'Morelia, Michoacán, México'],
    ['Modalidad', 'En Morelia o en remoto, con equipos de México y del extranjero'],
    ['Experiencia', 'Cerca de dos años en construcción, comercio electrónico y gobierno'],
    ['Frontend', 'React, Next.js, TypeScript, Tailwind CSS'],
    ['Backend', 'Python, FastAPI, Express, APIs REST; Java y Spring Boot (básico)'],
    ['Bases de datos', 'MySQL, MongoDB'],
    ['Formación', 'Ingeniería en Tecnologías de la Información, Universidad Tecnológica de Morelia'],
  ],
  servicesHeading: 'Qué construye Diego Pasaye como desarrollador Full Stack',
  services: [
    { heading: 'Aplicaciones web a medida', description: 'Paneles, plataformas internas y sistemas de gestión con React, Next.js y TypeScript.' },
    { heading: 'APIs y backend', description: 'Servicios REST con Python, FastAPI o Express sobre MySQL o MongoDB.' },
    { heading: 'Automatización con IA', description: 'Asistentes, extracción de datos de documentos y flujos que reducen la captura manual.' },
    { heading: 'Sitios para negocios', description: 'Sitios corporativos y de servicios con información clara, contacto y buen posicionamiento técnico.' },
  ],
  projects: [
    { slug: 'licitacionesia', note: 'Desarrollo Full Stack en equipo con NoMaTech: Next.js, FastAPI, OCR e IA para preparar licitaciones de obra pública.' },
    { slug: 'donofertas', note: 'Cupones, historial de precios y alertas de Mercado Libre: React, Node.js, SQLite y Cloudflare Workers. Proyecto individual.' },
    { slug: 'nakawe', note: 'Comercio electrónico de artesanías en un equipo de dos: productos, flujo de compra, pagos y envíos.' },
    { slug: 'barberdeck', note: 'Panel de gestión y asistente de IA en WhatsApp para barberías.' },
    { slug: 'cumicsa', note: 'Sitio corporativo para una empresa de construcción en Morelia.' },
  ],
  comparison: {
    heading: '¿Desarrollador Full Stack o Frontend: cuál necesitas?',
    intro:
      'Necesitas un desarrollador Full Stack si el producto guarda datos, tiene usuarios o automatiza un proceso. Basta un desarrollador Frontend si la API ya existe y falta construir o mejorar la interfaz.',
    columns: ['Criterio', 'Full Stack', 'Frontend'],
    rows: [
      ['Qué cubre', 'Interfaz, API, base de datos y despliegue', 'Interfaz, formularios, diseño adaptable y conexión con APIs'],
      ['Cuándo conviene', 'Producto nuevo, sistema interno o automatización', 'Equipo con backend propio o rediseño de una interfaz'],
      ['Tecnologías de Diego', 'Next.js, TypeScript, Python, FastAPI, MySQL, MongoDB', 'React, Next.js, TypeScript, Tailwind CSS'],
      ['Ejemplo', 'LicitacionesIA, en equipo con NoMaTech', 'Pladiermo, para el Municipio de Morelia'],
    ],
  },
  faqs: [
    { q: '¿Diego Pasaye hace páginas web para negocios en Morelia?', a: 'Sí. Participó en el desarrollo de los sitios de CUMICSA (construcción), MIA Bistro Caffé (restaurante) y NoMaTech (software), tres negocios de Morelia.' },
    { q: '¿Qué hace un desarrollador Full Stack?', a: 'Se encarga tanto de la parte que ve el usuario (frontend) como de la lógica, las APIs y la base de datos (backend), de modo que una sola persona puede llevar un producto web completo.' },
    { q: '¿Qué tecnologías usa Diego Pasaye?', a: 'React, Next.js, TypeScript, Tailwind CSS, Python, FastAPI, Express, MySQL, MongoDB, Git y Vercel.' },
    { q: '¿Está disponible para proyectos o empleo?', a: 'Sí, para oportunidades en Morelia y en remoto. El contacto es por correo, LinkedIn o el formulario del sitio.' },
  ],
  related: { href: '/desarrollador-frontend-morelia', label: 'Desarrollo Frontend en Morelia' },
}

export const metadata = roleMetadata(role)

export default function Page() {
  return <RolePage role={role} />
}
