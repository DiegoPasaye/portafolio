import type { Metadata, Viewport } from 'next'
import './globals.css'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import SmoothScroll from './components/SmoothScroll'
import CustomCursor from './components/CustomCursor'
import TopNav from './components/TopNav'
import JsonLd from './components/JsonLd'
import SiteFooter from './components/SiteFooter'
import { SITE_URL } from './site'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Diego Pasaye | Desarrollador Full Stack y Frontend en Morelia',
  description:
    'Diego Pasaye, desarrollador Full Stack y Frontend en Morelia, Michoacán. Aplicaciones web con React, Next.js, TypeScript, Python y FastAPI. Disponible en remoto.',
  keywords: [
    'Diego Pasaye',
    'Diego Pasaye developer',
    'desarrollador full stack',
    'desarrollador frontend',
    'desarrollador full stack Morelia',
    'desarrollador frontend Morelia',
    'desarrollador web Morelia',
    'programador Morelia',
    'React',
    'Next.js',
    'TypeScript',
    'Python',
    'FastAPI',
    'inteligencia artificial',
    'Morelia',
    'México',
    'web developer portfolio',
  ],
  authors: [{ name: 'Diego Pasaye', url: 'https://diegopasaye.dev' }],
  creator: 'Diego Pasaye',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Diego Pasaye | Desarrollador Full Stack y Frontend en Morelia',
    description:
      'Desarrollador Full Stack en Morelia, Michoacán, con cerca de dos años de experiencia profesional. React, Next.js, TypeScript, Python, FastAPI e inteligencia artificial.',
    url: 'https://diegopasaye.dev',
    siteName: 'Diego Pasaye',
    locale: 'es_MX',
    type: 'profile',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Diego Pasaye | Desarrollador Full Stack y Frontend en Morelia',
    description: 'Cerca de dos años de experiencia profesional con React, Next.js, TypeScript, Python, FastAPI e inteligencia artificial.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  other: {
    'geo.region': 'MX-MIC',
    'geo.placename': 'Morelia, Michoacán',
    'geo.position': '19.7060;-101.1950',
    ICBM: '19.7060, -101.1950',
    'content-language': 'es-MX',
  },
}

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-MX" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        {/* Cloudflare reemplaza los correos por "[email protected]" y solo los restaura con JavaScript;
            los rastreadores de IA no lo ejecutan. Estos comentarios lo desactivan en la página. */}
        <div hidden dangerouslySetInnerHTML={{ __html: '<!--email_off-->' }} />
        <JsonLd />
        <SmoothScroll>
          <CustomCursor />
          <TopNav />
          {children}
          <SiteFooter />
        </SmoothScroll>
        <div hidden dangerouslySetInnerHTML={{ __html: '<!--/email_off-->' }} />
      </body>
    </html>
  )
}
