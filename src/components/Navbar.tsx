import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { navLinks } from '../data/personal'
import { useActiveSection } from '../hooks/useActiveSection'

const ids = navLinks.map((l) => l.id)

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(ids)
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-gold/20 bg-charcoal/90 backdrop-blur">
      <nav aria-label="Main" className="wrap flex h-16 items-center justify-between px-5 sm:px-8">
        <a href="#home" className="font-serif text-2xl tracking-wider text-gold">SX</a>
        <ul className="hidden gap-8 md:flex">
          {navLinks.map((l) => (
            <li key={l.id} className="relative">
              <a href={`#${l.id}`} aria-current={active === l.id ? 'true' : undefined}
                className={`text-sm transition-colors ${active === l.id ? 'text-gold' : 'text-grey hover:text-ivory'}`}>{l.label}</a>
              {active === l.id && <motion.span layoutId="nav-dot" className="absolute -bottom-2 left-0 h-px w-full bg-gold" />}
            </li>
          ))}
        </ul>
        <button className="p-3 md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-gold/20 bg-charcoal md:hidden">
            {navLinks.map((l) => (
              <li key={l.id}><a href={`#${l.id}`} onClick={() => setOpen(false)}
                className={`block px-6 py-4 text-sm ${active === l.id ? 'text-gold' : 'text-grey'}`}>{l.label}</a></li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  )
}
