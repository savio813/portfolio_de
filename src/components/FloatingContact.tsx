import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Mail, MessageSquare, X, Rocket, MapPin } from 'lucide-react'
import { personal } from '../data/personal'

export default function FloatingContact() {
  const [open, setOpen] = useState(false)
  const [details, setDetails] = useState(false)
  const item = 'flex w-full items-center gap-3 px-4 py-3 text-left text-sm hover:bg-gold/10'
  return (
    <div className="fixed bottom-5 right-5 z-50">
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: 12, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12 }}
            className="absolute bottom-16 right-0 w-64 border border-gold/40 bg-emerald shadow-2xl" role="dialog" aria-label="Contact options">
            <a className={item} href={`mailto:${personal.email}`}><Mail size={16} className="text-gold" />Send an Email</a>
            <a className={`${item} border-t border-gold/20`} href="#contact" onClick={() => setOpen(false)}><Rocket size={16} className="text-gold" />Start a Project</a>
            <button className={`${item} border-t border-gold/20`} onClick={() => setDetails(!details)} aria-expanded={details}><MapPin size={16} className="text-gold" />View Contact Details</button>
            {details && <div className="border-t border-gold/20 px-4 py-3 text-xs text-grey">
              <p className="break-all">{personal.email}</p><p className="mt-1">{personal.location}</p></div>}
          </motion.div>
        )}
      </AnimatePresence>
      <button onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Close contact options' : 'Open contact options'}
        className="flex h-14 w-14 items-center justify-center border border-gold bg-gold text-emerald transition-colors hover:bg-ivory">
        {open ? <X size={22} /> : <MessageSquare size={22} />}
      </button>
    </div>
  )
}
