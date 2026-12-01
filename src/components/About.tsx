import { personal } from '../data/personal'
import Reveal, { SectionHead } from './Reveal'

const highlights = [
  ['Frontend architecture', 'React, Redux, React Query and Tailwind CSS.'],
  ['Backend integration', 'Express.js REST APIs consumed with Axios.'],
  ['Data layer', 'MySQL and PostgreSQL with Sequelize ORM.'],
  ['Delivery', 'Client communication, deployment and mentoring.']
]

export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap">
        <SectionHead title="Driven by Code. Inspired by Possibilities." />
        <div className="grid gap-14 lg:grid-cols-2">
          <Reveal className="space-y-5 leading-[1.8] text-ivory/85">
            {personal.intro.map((p) => <p key={p}>{p}</p>)}
          </Reveal>
          <Reveal delay={0.15}>
            <ul className="divide-y divide-gold/20 border-y border-gold/20">
              {highlights.map(([h, t]) => (
                <li key={h} className="py-5"><h3 className="text-2xl text-gold">{h}</h3><p className="mt-1 text-sm text-grey">{t}</p></li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
