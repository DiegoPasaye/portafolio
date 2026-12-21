import Link from 'next/link'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { faqs } from '../faqs'

export default function FAQ() {
  return (
    <section id="faq" className="scroll-mt-24">
      <div className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-36">
        <SectionHeading index="04" eyebrow="PREGUNTAS FRECUENTES" title="Información clave" />
        <div className="mt-12 flex flex-col border-t border-line md:mt-16">
          {faqs.map((f) => (
            <Reveal key={f.q} className="border-b border-line py-8">
              <h3 className="text-xl font-semibold tracking-tight md:text-2xl">{f.q}</h3>
              <p className="mt-3 max-w-2xl leading-relaxed text-muted">{f.a}</p>
            </Reveal>
          ))}
        </div>
        <p className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
          <Link href="/desarrollador-full-stack-morelia" className="hover:text-accent">
            Desarrollador Full Stack en Morelia →
          </Link>
          <Link href="/desarrollador-frontend-morelia" className="hover:text-accent">
            Desarrollador Frontend en Morelia →
          </Link>
        </p>
      </div>
    </section>
  )
}
