import { FormEvent, useState } from 'react'
import emailjs from '@emailjs/browser'
import { Loader2 } from 'lucide-react'
import { personal, emailConfig } from '../data/personal'

type Status = 'idle' | 'sending' | 'sent' | 'error' | 'fallback'
type Data = Record<string, string>
const types = ['Business website', 'React frontend', 'Full-stack web application', 'Backend / API', 'Website redesign or maintenance', 'Other']

const mailto = (d: Data) => {
  const body = `Name: ${d.name}\nEmail: ${d.email}\nCompany: ${d.company || '-'}\nProject type: ${d.projectType}\nBudget: ${d.budget || '-'}\n\n${d.message}`
  return `mailto:${personal.email}?subject=${encodeURIComponent('Project enquiry: ' + d.projectType)}&body=${encodeURIComponent(body)}`
}

export default function EnquiryForm() {
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<Data>({})
  const [last, setLast] = useState<Data>({})

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const d = Object.fromEntries(new FormData(form)) as Data
    const err: Data = {}
    if (d.name.trim().length < 2) err.name = 'Enter your full name.'
    if (!/^\S+@\S+\.\S+$/.test(d.email.trim())) err.email = 'Enter a valid email address.'
    if (d.message.trim().length < 20) err.message = 'Describe your project in at least 20 characters.'
    setErrors(err); setLast(d)
    if (Object.keys(err).length) return

    if (!emailConfig.configured) { setStatus('fallback'); return }
    setStatus('sending')
    try {
      await emailjs.send(emailConfig.serviceId!, emailConfig.templateId!, {
        to_email: personal.email, from_name: d.name, from_email: d.email, reply_to: d.email, company: d.company || '-',
        project_type: d.projectType, budget: d.budget || '-', message: d.message, contact_method: 'Email'
      }, { publicKey: emailConfig.publicKey })
      setStatus('sent'); form.reset()
    } catch { setStatus('error') }
  }

  const Err = ({ k }: { k: string }) => errors[k] ? <p id={`${k}-err`} role="alert" className="mt-1 text-xs text-red-300">{errors[k]}</p> : null
  const label = 'mb-1.5 block text-sm text-ivory/85'

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5 border border-gold/30 bg-emerald p-6 sm:p-8" aria-label="Project enquiry form">
      <div className="grid gap-5 sm:grid-cols-2">
        <div><label htmlFor="name" className={label}>Full name</label>
          <input id="name" name="name" autoComplete="name" required className="field" aria-invalid={!!errors.name} aria-describedby="name-err" /><Err k="name" /></div>
        <div><label htmlFor="email" className={label}>Email address</label>
          <input id="email" name="email" type="email" autoComplete="email" required className="field" aria-invalid={!!errors.email} aria-describedby="email-err" /><Err k="email" /></div>
        <div><label htmlFor="company" className={label}>Company or business name (optional)</label>
          <input id="company" name="company" autoComplete="organization" className="field" /></div>
        <div><label htmlFor="projectType" className={label}>Project type</label>
          <select id="projectType" name="projectType" className="field">{types.map((t) => <option key={t}>{t}</option>)}</select></div>
      </div>
      <div><label htmlFor="budget" className={label}>Estimated budget (optional)</label>
        <input id="budget" name="budget" placeholder="e.g. €3,000 – €5,000" className="field" /></div>
      <div><label htmlFor="message" className={label}>Project description</label>
        <textarea id="message" name="message" rows={5} required className="field" aria-invalid={!!errors.message} aria-describedby="message-err" /><Err k="message" /></div>
      <p className="text-sm text-grey">Preferred contact method: <span className="text-ivory">Email</span></p>
      <button type="submit" disabled={status === 'sending'} className="btn btn-gold w-full disabled:opacity-60">
        {status === 'sending' ? <><Loader2 size={16} className="animate-spin" />Sending…</> : 'Send enquiry'}
      </button>
      <div aria-live="polite" className="text-sm">
        {status === 'sent' && <p className="text-gold">Thank you. Your enquiry was delivered and I will reply by email.</p>}
        {status === 'error' && <p className="text-red-300">The enquiry could not be sent. Please <a className="underline" href={mailto(last)}>send it by email instead</a>.</p>}
        {status === 'fallback' && <p className="text-ivory/85">The enquiry form is not connected to an email service yet, so nothing has been sent. <a className="text-gold underline" href={mailto(last)}>Open your email app with your message ready</a>.</p>}
      </div>
    </form>
  )
}
