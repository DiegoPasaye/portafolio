import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Experience from './components/Experience'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import { HomeJsonLd } from './components/JsonLd'

export default function Home() {
  return (
    <main>
      <HomeJsonLd />
      <Hero />
      <About />
      <Projects />
      <Experience />
      <FAQ />
      <Contact />
    </main>
  )
}
