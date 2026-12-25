import type { MetadataRoute } from 'next'
import { caseStudyProjects } from './data'
import { LAST_UPDATED, SITE_URL } from './site'

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '',
    '/desarrollador-full-stack-morelia',
    '/desarrollador-frontend-morelia',
    '/proyectos',
    ...caseStudyProjects.map((project) => `/${project.slug}`),
  ]
  return paths.map((path) => ({ url: `${SITE_URL}${path}`, lastModified: LAST_UPDATED }))
}
