import { services } from '../data/services'
import Reveal, { SectionHead } from './Reveal'

export default function Services() {
  return (
    <section id="services" className="section bg-emerald">
      <div className="wrap">
        <SectionHead title="Services" text="What I can build or improve for your business." light />
        <div className="grid gap-px border border-gold/25 bg-gold/25 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 0.08} className="bg-emerald p-8 transition-colors hover:bg-charcoal">
              <h3 className="text-2xl text-gold">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ivory/75">{s.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
