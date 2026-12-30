import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Diego Pasaye — Desarrollador Full Stack',
    short_name: 'Diego Pasaye',
    description:
      'Portafolio de Diego Pasaye, desarrollador Full Stack en Morelia, México. Aplicaciones web con React, Next.js, TypeScript, Python y FastAPI.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0a0a0a',
    theme_color: '#0a0a0a',
    icons: [{ src: '/favicon.ico', sizes: 'any', type: 'image/x-icon' }],
  }
}
