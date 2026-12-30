import RolePage, { roleMetadata, type Role } from '../components/RolePage'

const role: Role = {
  path: '/desarrollador-frontend-morelia',
  title: 'Desarrollador Frontend en Morelia | Diego Pasaye',
  description:
    'Desarrollador Frontend en Morelia: interfaces con React, Next.js, TypeScript y Tailwind CSS. Experiencia en gobierno digital y comercio electrónico.',
  heading: 'Desarrollador Frontend en Morelia',
  intro: [
    'Soy Diego Pasaye, desarrollador Frontend en Morelia. Convierto procesos y diseños en interfaces claras, adaptables a móvil y fáciles de usar.',
    'He desarrollado formularios y recorridos institucionales para el Municipio de Morelia y la experiencia de compra de una tienda de artesanías.',
  ],
  facts: [
    ['Ubicación', 'Morelia, Michoacán, México'],
    ['Modalidad', 'En Morelia o en remoto, con equipos de México y del extranjero'],
    ['Experiencia', 'Frontend en la Contraloría Municipal de Morelia (marzo a septiembre de 2024) y puestos Full Stack de junio de 2025 a noviembre de 2026'],
    ['Tecnologías', 'React, Next.js, Angular, TypeScript, JavaScript, HTML/CSS, Tailwind CSS'],
    ['Diseño', 'Maquetación a partir de Figma'],
  ],
  servicesHeading: 'Qué construye Diego Pasaye como desarrollador Frontend',
  services: [
    { heading: 'Interfaces en React y Next.js', description: 'Componentes reutilizables con TypeScript y renderizado en servidor para que el contenido sea indexable.' },
    { heading: 'Formularios y flujos', description: 'Capturas largas divididas en pasos, con validaciones y estados comprensibles.' },
    { heading: 'Diseño adaptable', description: 'Maquetación con Tailwind CSS a partir de diseños en Figma, para móvil y escritorio.' },
    { heading: 'Integración con APIs', description: 'Conexión con servicios REST y actualización en tiempo real cuando el proceso lo requiere.' },
  ],
  projects: [
    { slug: 'pladiermo', note: 'Frontend con Angular 17 y TypeScript de la plataforma de entrega-recepción del Municipio de Morelia.' },
    { slug: 'nakawe', note: 'Interfaces y experiencia de usuario de un comercio electrónico de artesanías.' },
    { slug: 'licitacionesia', note: 'Interfaces densas en datos para expedientes y matrices de precios, en equipo con NoMaTech.' },
    { slug: 'mia-bistro', note: 'Sitio de un bistró en Morelia con menú, reservaciones y ubicación.' },
  ],
  faqs: [
    { q: '¿Qué hace un desarrollador Frontend?', a: 'Construye la parte de un sitio o aplicación con la que interactúa la persona: estructura, estilos, comportamiento, accesibilidad y conexión con los datos.' },
    { q: '¿Qué experiencia frontend tiene Diego Pasaye?', a: 'Fue desarrollador Frontend en la Contraloría Municipal de Morelia (marzo a septiembre de 2024) y después trabajó como desarrollador Full Stack en Fundación Nakawé y Cumicsa Construcciones, hasta noviembre de 2026.' },
    { q: '¿Trabaja en remoto?', a: 'Sí. Está en Morelia y colabora en remoto con equipos de México y del extranjero.' },
  ],
  related: { href: '/desarrollador-full-stack-morelia', label: 'Compara Full Stack y Frontend' },
}

export const metadata = roleMetadata(role)

export default function Page() {
  return <RolePage role={role} />
}
