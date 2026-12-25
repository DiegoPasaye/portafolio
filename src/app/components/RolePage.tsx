import type { Metadata } from 'next'
import Link from 'next/link'
import { getProjectBySlug, profile, type ProjectSlug } from '../data'
import { serializeJsonLd } from '../lib/jsonld'
import { LAST_UPDATED, SITE_NAME, SITE_URL } from '../site'

export type Role = {
  path: string
  title: string
  description: string
  heading: string
  intro: string[]
  facts: Array<[label: string, value: string]>
  servicesHeading: string
  services: Array<{ heading: string; description: string }>
  projects: Array<{ slug: ProjectSlug; note: string }>
  comparison?: { heading: string; intro: string; columns: string[]; rows: string[][] }
  faqs: Array<{ q: string; a: string }>
  related: { href: string; label: string }
}

export function roleMetadata(role: Role): Metadata {
  return {
    title: role.title,
    description: role.description,
    alternates: { canonical: role.path },
    openGraph: {
      type: 'website',
      title: role.title,
      description: role.description,
      url: role.path,
      siteName: SITE_NAME,
      locale: 'es_MX',
      images: ['/opengraph-image'],
    },
    twitter: {
      card: 'summary_large_image',
      title: role.title,
      description: role.description,
      images: ['/opengraph-image'],
    },
  }
}

const cell = 'border-b border-line py-3 pr-3 text-left align-top md:pr-6'

export default function RolePage({ role }: { role: Role }) {
  const url = `${SITE_URL}${role.path}`
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: role.title,
        description: role.description,
        inLanguage: 'es-MX',
        dateModified: LAST_UPDATED,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#person` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: role.heading, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: role.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: { '@type': 'Answer', text: faq.a },
        })),
      },
    ],
  }

  return (
    <main className="mx-auto min-h-dvh max-w-[900px] px-6 pb-24 pt-28 md:px-10 md:pt-36">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <Link href="/" className="font-mono text-xs tracking-widest text-faint hover:text-fg">
        ← {profile.name.toUpperCase()}
      </Link>
      <h1 className="mt-8 text-4xl font-semibold tracking-tighter md:text-6xl">{role.heading}</h1>
      <div className="mt-8 flex flex-col gap-5 text-lg leading-relaxed text-muted">
        {role.intro.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>

      <table className="mt-10 w-full border-t border-line text-sm leading-relaxed">
        <caption className="sr-only">Datos de {profile.name}</caption>
        <tbody>
          {role.facts.map(([label, value]) => (
            <tr key={label}>
              <th scope="row" className={`${cell} w-32 font-medium md:w-48`}>{label}</th>
              <td className={`${cell} text-muted`}>{value}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <section className="mt-16 border-t border-line pt-10">
        <h2 className="text-3xl font-semibold tracking-tight">{role.servicesHeading}</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {role.services.map((s) => (
            <div key={s.heading} className="rounded-xl border border-line bg-surface p-6">
              <h3 className="text-lg font-medium">{s.heading}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16 border-t border-line pt-10">
        <h2 className="text-3xl font-semibold tracking-tight">Proyectos de {profile.name} que lo respaldan</h2>
        <ul className="mt-8 space-y-6">
          {role.projects.map(({ slug, note }) => (
            <li key={slug}>
              <Link href={`/${slug}`} className="text-lg font-medium hover:text-accent">
                {getProjectBySlug(slug)?.name} →
              </Link>
              <p className="mt-2 leading-relaxed text-muted">{note}</p>
            </li>
          ))}
        </ul>
      </section>

      {role.comparison ? (
        <section className="mt-16 border-t border-line pt-10">
          <h2 className="text-3xl font-semibold tracking-tight">{role.comparison.heading}</h2>
          <p className="mt-6 leading-relaxed text-muted">{role.comparison.intro}</p>
          <div className="mt-8 overflow-x-auto">
            <table className="w-full text-sm leading-relaxed">
              <thead>
                <tr>
                  {role.comparison.columns.map((column) => (
                    <th key={column} scope="col" className={`${cell} font-medium`}>{column}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {role.comparison.rows.map(([label, ...values]) => (
                  <tr key={label}>
                    <th scope="row" className={`${cell} font-medium`}>{label}</th>
                    {values.map((value) => (
                      <td key={value} className={`${cell} text-muted`}>{value}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}

      <section className="mt-16 border-t border-line pt-10">
        <h2 className="text-3xl font-semibold tracking-tight">Preguntas frecuentes</h2>
        <dl className="mt-8 space-y-8">
          {role.faqs.map((faq) => (
            <div key={faq.q}>
              <dt className="text-lg font-medium">{faq.q}</dt>
              <dd className="mt-3 leading-relaxed text-muted">{faq.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="mt-16 flex flex-wrap items-center gap-6 border-t border-line pt-10">
        <a href={`mailto:${profile.email}`} className="rounded-full bg-fg px-6 py-3 text-sm font-medium text-bg">
          Escríbeme
        </a>
        <Link href={role.related.href} className="text-sm text-muted hover:text-accent">
          {role.related.label} →
        </Link>
      </div>
    </main>
  )
}
