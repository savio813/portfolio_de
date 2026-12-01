import { projects } from '../data/projects'
import Reveal, { SectionHead } from './Reveal'
import ProjectCard from './ProjectCard'

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="wrap">
        <SectionHead title="Featured Projects" text="Real projects from my professional development work. The live sites are public; I do not claim to own or currently maintain them." />
        <div className="space-y-24">
          {projects.map((p, i) => <Reveal key={p.id}><ProjectCard p={p} flip={i % 2 === 1} /></Reveal>)}
        </div>
      </div>
    </section>
  )
}
