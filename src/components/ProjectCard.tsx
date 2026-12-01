import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ExternalLink, Github, ChevronDown } from 'lucide-react'
import type { Project } from '../data/projects'
import SafeImage from './SafeImage'

export default function ProjectCard({ p, flip }: { p: Project; flip: boolean }) {
  const [open, setOpen] = useState(false)
  return (
    <article className="grid items-center gap-8 lg:grid-cols-12">
      <div className={`group overflow-hidden border border-gold/30 lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
        <SafeImage src={p.image} alt={`Screenshot of ${p.title}`} label={p.title}
          className="aspect-[16/10] w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
      </div>
      <div className="lg:col-span-5">
        <p className="text-sm text-gold">{p.category}</p>
        <h3 className="mt-2 text-3xl sm:text-4xl">{p.title}</h3>
        <p className="mt-4 leading-relaxed text-grey">{p.description}</p>
        <ul className="mt-5 flex flex-wrap gap-2">{p.tech.map((t) => <li key={t} className="tag">{t}</li>)}</ul>
        <div className="mt-6 flex flex-wrap gap-3">
          {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-gold !min-h-[44px] !px-5"><ExternalLink size={16} />Visit Live Website</a>}
          {p.repoUrl && <a href={p.repoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line !min-h-[44px] !px-5"><Github size={16} />GitHub</a>}
          <button onClick={() => setOpen(!open)} aria-expanded={open} className="btn btn-line !min-h-[44px] !px-5">
            View project details <ChevronDown size={16} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
          </button>
        </div>
        <AnimatePresence initial={false}>
          {open && (
            <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
              className="mt-5 list-disc space-y-1 overflow-hidden pl-5 text-sm text-ivory/85 marker:text-gold">
              {p.features.map((f) => <li key={f}>{f}</li>)}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </article>
  )
}
