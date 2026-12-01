import { experience } from '../data/experience'
import { personal } from '../data/personal'
import Reveal, { SectionHead } from './Reveal'

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="wrap">
        <SectionHead title="Experience" />
        <div className="grid gap-12 lg:grid-cols-[2fr_1fr]">
          <div>
            {experience.map((e) => (
              <Reveal key={e.company} className="border-l border-gold/50 pl-6 sm:pl-8">
                <p className="text-sm text-gold">{e.period}</p>
                <h3 className="mt-1 text-3xl">{e.role} — {e.company}</h3>
                <p className="text-sm text-grey">{e.place}</p>
                <ul className="mt-6 list-disc space-y-2 pl-5 text-ivory/85 marker:text-gold">{e.points.map((x) => <li key={x}>{x}</li>)}</ul>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1} className="h-fit space-y-6 border border-gold/30 p-8">
            <div><p className="font-serif text-5xl text-gold">{personal.stats.overall}</p><p className="text-sm text-grey">Years of overall professional experience</p></div>
            <div className="h-px bg-gold/25" />
            <div><p className="font-serif text-5xl text-gold">{personal.stats.it}</p><p className="text-sm text-grey">Years of IT and software development experience</p></div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
