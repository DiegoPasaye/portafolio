import type { MetadataRoute } from 'next'
import { caseStudyProjects } from './data'
import { SITE_URL } from './site'

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '',
    '/desarrollador-full-stack-morelia',
    '/desarrollador-frontend-morelia',
    '/proyectos',
    ...caseStudyProjects.map((project) => `/${project.slug}`),
  ]
  // Actualizar cuando cambie el contenido publicado.
  return paths.map((path) => ({ url: `${SITE_URL}${path}`, lastModified: '2026-12-20' }))
}
