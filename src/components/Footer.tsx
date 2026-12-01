import { personal } from '../data/personal'

const links = [['Home', '#home'], ['About', '#about'], ['Projects', '#projects'], ['Services', '#services'], ['Contact', '#contact']]

export default function Footer() {
  return (
    <footer className="border-t border-gold/25 px-5 py-14 sm:px-8">
      <div className="wrap grid gap-10 md:grid-cols-2">
        <div>
          <p className="font-serif text-3xl text-gold">{personal.name}</p>
          <p className="mt-2 text-sm text-ivory/85">{personal.shortTitle}</p>
          <p className="text-sm text-grey">{personal.location}</p>
          <p className="mt-3 text-sm">Email: <a className="text-gold hover:underline" href={`mailto:${personal.email}`}>{personal.email}</a></p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-grey md:justify-end">
          {links.map(([l, h]) => <li key={l}><a className="hover:text-gold" href={h}>{l}</a></li>)}
          <li><a className="hover:text-gold" href={personal.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
          {personal.linkedin && <li><a className="hover:text-gold" href={personal.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>}
        </ul>
      </div>
      <div className="wrap mt-10 flex flex-col justify-between gap-2 border-t border-gold/15 pt-6 text-xs text-grey sm:flex-row">
        <p>Designed &amp; Developed by Savio Xavier</p>
        <p>© {personal.year} Savio Xavier. All rights reserved.</p>
      </div>
    </footer>
  )
}
