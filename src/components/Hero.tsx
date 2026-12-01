import { motion } from 'motion/react'
import { MapPin } from 'lucide-react'
import { personal } from '../data/personal'
import SafeImage from './SafeImage'

const floaters = [
  { t: 'React.js', c: 'left-0 top-10', d: 0 }, { t: 'TypeScript', c: 'right-0 top-24', d: 0.8 },
  { t: 'Node.js', c: 'left-2 bottom-24', d: 1.4 }, { t: 'PostgreSQL', c: 'right-2 bottom-8', d: 0.4 }
]
const line = ['Crafting Digital Experiences.', 'Engineering Better Solutions.']

export default function Hero() {
  const s = personal.stats
  return (
    <section id="home" className="relative flex min-h-screen items-center bg-emerald px-5 pb-20 pt-32 sm:px-8">
      <div className="wrap grid items-center gap-16 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="mb-6 flex items-center gap-2 text-sm text-grey"><MapPin size={16} className="text-gold" />{personal.location}</p>
          <h1 className="text-5xl leading-[1.05] sm:text-6xl xl:text-7xl">
            {line.map((l, i) => (
              <motion.span key={l} className={`block ${i === 1 ? 'italic text-gold' : ''}`}
                initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.2 + i * 0.25, ease: [0.22, 1, 0.36, 1] }}>{l}</motion.span>
            ))}
          </h1>
          <p className="mt-8 max-w-xl leading-relaxed text-ivory/80">
            I'm Savio Xavier — a React Developer and Software Engineer with 2.8 years of IT experience, building responsive web applications and meaningful digital experiences.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#projects" className="btn btn-gold">Explore My Work</a>
            <a href="#contact" className="btn btn-line">Start a Project</a>
          </div>
          <dl className="mt-14 grid max-w-lg grid-cols-3 border-t border-gold/30 pt-6">
            {[[s.overall, 'Years overall professional experience'], [s.it, 'Years software development experience'], [s.projects, 'Featured projects']].map(([n, l]) => (
              <div key={l} className="pr-3"><dt className="font-serif text-4xl text-gold">{n}</dt><dd className="mt-1 text-xs leading-snug text-grey">{l}</dd></div>
            ))}
          </dl>
        </div>
        <div className="relative mx-auto aspect-[4/5] w-full max-w-sm">
          <div className="absolute inset-4 translate-x-4 translate-y-4 border border-gold/50" />
          <SafeImage src={personal.portrait} alt={`Portrait of ${personal.name}`} label="SX" className="relative h-full w-full border border-gold/30" />
          {floaters.map((f) => (
            <motion.span key={f.t} className={`absolute ${f.c} border border-gold/50 bg-charcoal px-3 py-1.5 text-xs text-gold`}
              animate={{ y: [0, -8, 0] }} transition={{ duration: 5, repeat: Infinity, delay: f.d, ease: 'easeInOut' }}>{f.t}</motion.span>
          ))}
        </div>
      </div>
    </section>
  )
}
