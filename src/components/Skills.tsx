import { Layout, Server, Database, Wrench } from 'lucide-react'
import type { ComponentType } from 'react'
import { skills } from '../data/skills'
import Reveal, { SectionHead } from './Reveal'

const icons: Record<string, ComponentType<{ size?: number; className?: string }>> = { Layout, Server, Database, Wrench }

export default function Skills() {
  return (
    <section id="skills" className="section bg-emerald">
      <div className="wrap">
        <SectionHead title="Technical Skills" light />
        <div className="grid gap-6 md:grid-cols-2">
          {skills.map((g, i) => {
            const Icon = icons[g.icon]
            return (
              <Reveal key={g.group} delay={(i % 2) * 0.1} className="border border-gold/25 p-8">
                <h3 className="flex items-center gap-3 text-2xl text-gold"><Icon size={22} />{g.group}</h3>
                <ul className="mt-6 flex flex-wrap gap-2">{g.items.map((s) => <li key={s} className="tag !text-ivory/85">{s}</li>)}</ul>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
