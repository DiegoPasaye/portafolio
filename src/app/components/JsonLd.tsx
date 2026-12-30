// Structured data (JSON-LD) for diegopasaye.dev — GEO entity recognition.
// Server components: the JSON ships in the initial HTML so AI crawlers (GPTBot,
// ClaudeBot, PerplexityBot) and Google see it without executing JavaScript.
//
// - JsonLd (layout, every page): the entities, Person + Service + WebSite.
// - HomeJsonLd (home only): ProfilePage + FAQPage, because that content is only
//   visible there and Google asks for markup to match what the visitor sees.

import { serializeJsonLd } from '../lib/jsonld'
import { LAST_UPDATED, SITE_URL } from '../site'
import { faqs } from '../faqs'

const SITE = SITE_URL

const entitiesJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${SITE}/#person`,
      name: 'Diego Pasaye',
      alternateName: ['DiegoPasaye', 'Diego Pasaye desarrollador'],
      givenName: 'Diego',
      familyName: 'Pasaye',
      url: SITE,
      image: `${SITE}/opengraph-image`,
      jobTitle: ['Desarrollador Full Stack', 'Desarrollador Frontend', 'Full Stack Developer'],
      description:
        'Desarrollador Full Stack con cerca de dos años de experiencia profesional y egresado de Ingeniería en Tecnologías de la Información, con experiencia en productos web para construcción, comercio electrónico y gobierno.',
      email: 'mailto:pasayealvarado@gmail.com',
      knowsLanguage: ['es-MX', 'en'],
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Morelia',
        addressRegion: 'Michoacán',
        addressCountry: 'MX',
      },
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'Universidad Tecnológica de Morelia',
        sameAs: 'https://www.utmorelia.edu.mx/',
      },
      hasOccupation: {
        '@type': 'Occupation',
        name: 'Desarrollador Full Stack',
        occupationLocation: { '@type': 'City', name: 'Morelia' },
        occupationalCategory: '15-1254.00', // O*NET-SOC: Web Developers
      },
      knowsAbout: [
        'Full Stack Development',
        'Frontend Development',
        'Automatización de licitaciones',
        'Licitaciones de obra pública',
        'Software para licitaciones',
        'Análisis de precios unitarios',
        'FASAR',
        'Next.js',
        'React',
        'Angular',
        'JavaScript',
        'TypeScript',
        'HTML',
        'CSS',
        'Node.js',
        'Python',
        'FastAPI',
        'MySQL',
        'MongoDB',
        'Vercel',
        'Artificial Intelligence',
        'Process Automation',
        'Quantitative Research',
        'Probabilistic Modeling',
        'Asynchronous Systems',
      ],
      sameAs: [
        'https://github.com/DiegoPasaye',
        'https://www.linkedin.com/in/diegopasaye/',
        'https://x.com/diegopasayee',
        'https://www.instagram.com/diegopasaye6/',
      ],
    },
    {
      '@type': 'Service',
      '@id': `${SITE}/#service`,
      name: 'Desarrollo de software en Morelia',
      url: SITE,
      description:
        'Servicios de desarrollo de software full stack, automatización de procesos de licitación y plataformas web en Morelia, Michoacán.',
      areaServed: [
        { '@type': 'City', name: 'Morelia' },
        { '@type': 'State', name: 'Michoacán' },
        { '@type': 'Country', name: 'México' },
      ],
      serviceType: ['Desarrollo web full stack', 'Desarrollo frontend', 'Software a medida'],
      image: `${SITE}/opengraph-image`,
      provider: { '@id': `${SITE}/#person` },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE}/#website`,
      name: 'Diego Pasaye',
      alternateName: 'diegopasaye.dev',
      url: SITE,
      description:
        'Portafolio de Diego Pasaye, Desarrollador Full Stack en Morelia, Michoacán, con experiencia en productos web para construcción, comercio electrónico y gobierno.',
      inLanguage: 'es-MX',
      publisher: { '@id': `${SITE}/#person` },
      author: { '@id': `${SITE}/#person` },
    },
  ],
}

const homeJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfilePage',
      '@id': `${SITE}/#profilepage`,
      url: SITE,
      name: 'Diego Pasaye — Desarrollador Full Stack',
      isPartOf: { '@id': `${SITE}/#website` },
      about: { '@id': `${SITE}/#person` },
      mainEntity: { '@id': `${SITE}/#person` },
      dateModified: LAST_UPDATED,
      inLanguage: 'es-MX',
      // Marks the most quotable, self-contained sections for AI assistants / voice.
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['#presentation h1', '#presentation p', '#aboutMe p'],
      },
      hasPart: [
        {
          '@type': 'SoftwareApplication',
          name: 'LicitacionesIA',
          alternateName: 'LicitacionesIA por NoMaTech',
          url: `${SITE}/licitacionesia`,
          sameAs: 'https://licitacionesia.nomatech.dev',
          description:
            'Software para automatizar licitaciones de obra pública en México, análisis de precios unitarios (APU), FASAR y preparación documental técnica y legal.',
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web',
          author: { '@id': `${SITE}/#person` },
        },
        {
          '@type': 'SoftwareApplication',
          name: 'DonOfertas',
          url: `${SITE}/donofertas`,
          sameAs: 'https://donofertas.com',
          description:
            'Sitio de cupones, historial de precios y alertas de Mercado Libre México, desarrollado de forma individual.',
          applicationCategory: 'ShoppingApplication',
          operatingSystem: 'Web',
          author: { '@id': `${SITE}/#person` },
        },
        {
          '@type': 'SoftwareSourceCode',
          name: 'Nakawé',
          url: `${SITE}/nakawe`,
          description:
            'Plataforma de comercio electrónico desarrollada en un equipo de dos para exhibir productos artesanales y facilitar su comercialización a nivel nacional.',
          author: { '@id': `${SITE}/#person` },
        },
        {
          '@type': 'SoftwareSourceCode',
          name: 'Pladiermo',
          url: `${SITE}/pladiermo`,
          description:
            'Plataforma Digital de Entrega-Recepción para el Municipio de Morelia; Diego participó en el desarrollo frontend de interfaces, formularios y recorridos de usuario.',
          author: { '@id': `${SITE}/#person` },
        },
        {
          '@type': 'SoftwareApplication',
          name: 'BarberDeck',
          url: `${SITE}/barberdeck`,
          description:
            'Plataforma de automatización para barberías con un panel web de gestión y un asistente de inteligencia artificial integrado a WhatsApp.',
          applicationCategory: 'BusinessApplication',
          author: { '@id': `${SITE}/#person` },
        },
        {
          '@type': 'SoftwareSourceCode',
          name: 'Polymarket Probability Research Bot',
          url: `${SITE}/polymarket-bot`,
          description:
            'Sistema en Python para investigar mercados de Ethereum de cinco minutos con datos en tiempo real, modelos probabilísticos, ejecución maker, backtesting y simulaciones Monte Carlo.',
          programmingLanguage: 'Python',
          author: { '@id': `${SITE}/#person` },
        },
        {
          '@type': 'CreativeWork',
          name: 'CUMICSA',
          url: `${SITE}/cumicsa`,
          description:
            'Sitio corporativo para una empresa de construcción e infraestructura en Morelia; Diego Pasaye participó en el desarrollo Full Stack.',
          author: { '@id': `${SITE}/#person` },
        },
        {
          '@type': 'CreativeWork',
          name: 'MIA Bistro Caffé',
          url: `${SITE}/mia-bistro`,
          description:
            'Sitio web para un bistró mediterráneo en Morelia, con información de menú, reservaciones, horario y ubicación; Diego Pasaye participó en el desarrollo Full Stack.',
          author: { '@id': `${SITE}/#person` },
        },
        {
          '@type': 'CreativeWork',
          name: 'NoMaTech',
          url: `${SITE}/nomatech`,
          description:
            'Sitio corporativo para una firma de software a medida, inteligencia artificial y automatización en Morelia; Diego Pasaye participó en el desarrollo Full Stack.',
          author: { '@id': `${SITE}/#person` },
        },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${SITE}/#faq`,
      isPartOf: { '@id': `${SITE}/#website` },
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: { '@type': 'Answer', text: faq.a },
      })),
    },
  ],
}

function Script({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />
}

export default function JsonLd() {
  return <Script data={entitiesJsonLd} />
}

export function HomeJsonLd() {
  return <Script data={homeJsonLd} />
}
