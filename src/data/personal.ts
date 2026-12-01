/** Single source of truth for personal details. Edit here only. */
export const personal = {
  name: 'Savio Xavier',
  title: 'React Developer | Software Engineer | Freelance Web Developer',
  shortTitle: 'React Developer | Software Engineer',
  location: 'Freiburg, Germany',
  email: 'saviox813@gmail.com',
  github: 'https://github.com/savio813',
  existingPortfolio: 'https://savioxavier.online',
  linkedin: '', // Paste your real LinkedIn URL here. Left empty = link is hidden.
  portrait: '/images/savio.jpg', // Optional. Falls back to a monogram if missing.
  stats: { overall: '6+', it: '2.8', projects: '4' },
  intro: [
    "I'm Savio Xavier, a React Developer and Software Engineer based in Freiburg, Germany, with 6 years of overall professional experience, including 2.8 years in IT and software development.",
    'I specialize in building scalable, maintainable, and responsive web applications using React.js and the MERN stack. My experience includes frontend architecture, backend integrations, database management, API development, and delivering intuitive user experiences.',
    'I enjoy transforming ideas into practical digital solutions through clean code, thoughtful design, and modern web technologies.'
  ],
  year: 2026
}

/** EmailJS settings come from .env (see README). Recipient: personal.email. */
export const emailConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined,
  get configured() { return Boolean(this.serviceId && this.templateId && this.publicKey) }
}

export const navLinks = [
  { id: 'home', label: 'Home' }, { id: 'about', label: 'About' }, { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' }, { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' }, { id: 'contact', label: 'Contact' }
]
