import RolePage, { roleMetadata, type Role } from '../components/RolePage'

const role: Role = {
  path: '/desarrollador-full-stack-morelia',
  title: 'Desarrollador Full Stack en Morelia | Diego Pasaye',
  description:
    'Desarrollador Full Stack en Morelia, Michoacán: aplicaciones web, APIs, bases de datos y automatización con IA. Next.js, TypeScript, Python y FastAPI.',
  heading: 'Desarrollador Full Stack en Morelia',
  intro: [
    'Soy Diego Pasaye, desarrollador Full Stack en Morelia, Michoacán. Construyo aplicaciones web de principio a fin: la interfaz, la API, la base de datos y el despliegue.',
    'Tengo más de 18 meses de experiencia profesional en proyectos para construcción, comercio electrónico y gobierno. Trabajo con empresas y equipos en Morelia, y en remoto con el resto de México y el extranjero.',
  ],
  services: [
    { heading: 'Aplicaciones web a medida', description: 'Paneles, plataformas internas y sistemas de gestión con React, Next.js y TypeScript.' },
    { heading: 'APIs y backend', description: 'Servicios REST con Python, FastAPI, Express o Spring Boot sobre MySQL o MongoDB.' },
    { heading: 'Automatización con IA', description: 'Asistentes, extracción de datos de documentos y flujos que reducen la captura manual.' },
    { heading: 'Sitios para negocios', description: 'Sitios corporativos y de servicios con información clara, contacto y buen posicionamiento técnico.' },
  ],
  projects: [
    { slug: 'licitacionesia', note: 'Desarrollo Full Stack en equipo con Nomatech: Next.js, FastAPI, OCR e IA para preparar licitaciones de obra pública.' },
    { slug: 'nakawe', note: 'Comercio electrónico de productos artesanales, desarrollado en un equipo de dos personas.' },
    { slug: 'barberdeck', note: 'Panel de gestión y asistente de IA en WhatsApp para barberías.' },
    { slug: 'cumicsa', note: 'Sitio corporativo para una empresa de construcción en Morelia.' },
  ],
  faqs: [
    { q: '¿Qué hace un desarrollador Full Stack?', a: 'Se encarga tanto de la parte que ve el usuario (frontend) como de la lógica, las APIs y la base de datos (backend), de modo que una sola persona puede llevar un producto web completo.' },
    { q: '¿Qué tecnologías usa Diego Pasaye?', a: 'React, Next.js, TypeScript, Tailwind CSS, Python, FastAPI, Express, Spring Boot, MySQL, MongoDB, Git y Vercel.' },
    { q: '¿Está disponible para proyectos o empleo?', a: 'Sí, para oportunidades en Morelia y en remoto. El contacto es por correo, LinkedIn o el formulario del sitio.' },
  ],
  related: { href: '/desarrollador-frontend-morelia', label: 'Desarrollo Frontend en Morelia' },
}

export const metadata = roleMetadata(role)

export default function Page() {
  return <RolePage role={role} />
}
