import { motion } from 'motion/react'
import type { ReactNode } from 'react'

export default function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  )
}

export function SectionHead({ title, text, light }: { title: string; text?: string; light?: boolean }) {
  return (
    <Reveal className="mb-14 max-w-2xl">
      <h2 className="text-4xl leading-tight sm:text-5xl">{title}</h2>
      <div className="mt-5 h-px w-16 bg-gold" />
      {text && <p className={`mt-6 leading-relaxed ${light ? 'text-ivory/80' : 'text-grey'}`}>{text}</p>}
    </Reveal>
  )
}
