import Link from 'next/link'
import { caseStudyProjects } from '../data'
import { LAST_UPDATED } from '../site'

const pages = [
  { href: '/desarrollador-full-stack-morelia', label: 'Desarrollador Full Stack en Morelia' },
  { href: '/desarrollador-frontend-morelia', label: 'Desarrollador Frontend en Morelia' },
  { href: '/proyectos', label: 'Todos los proyectos' },
  { href: '/#contact', label: 'Contacto' },
]

const updated = new Intl.DateTimeFormat('es-MX', { dateStyle: 'long', timeZone: 'UTC' }).format(
  new Date(LAST_UPDATED),
)

// Enlaces internos en todas las páginas: ninguna ruta indexable queda huérfana.
export default function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-[1400px] px-6 py-12 md:px-10">
        <nav aria-label="Pie de página" className="grid gap-10 text-sm text-muted md:grid-cols-[1fr_2fr]">
          <ul className="space-y-3">
            {pages.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="transition-colors hover:text-accent">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="grid gap-3 sm:grid-cols-2">
            {caseStudyProjects.map(({ slug, name }) => (
              <li key={slug}>
                <Link href={`/${slug}`} className="transition-colors hover:text-accent">
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-12 flex flex-col gap-2 border-t border-line pt-8 font-mono text-xs tracking-widest text-faint md:flex-row md:items-center md:justify-between">
          <span>© 2026 DIEGO PASAYE</span>
          <span>
            ACTUALIZADO EL <time dateTime={LAST_UPDATED}>{updated.toUpperCase()}</time>
          </span>
          <span>BUILT WITH NEXT.JS · GSAP · TAILWIND</span>
        </div>
      </div>
    </footer>
  )
}
