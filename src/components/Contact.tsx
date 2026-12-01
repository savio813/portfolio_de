import { Mail } from 'lucide-react'
import { personal } from '../data/personal'
import Reveal from './Reveal'
import EnquiryForm from './EnquiryForm'

export default function Contact() {
  return (
    <section id="contact" className="section bg-emerald">
      <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.2fr]">
        <Reveal>
          <h2 className="text-4xl leading-tight sm:text-5xl">Let's Build Something Exceptional.</h2>
          <div className="mt-5 h-px w-16 bg-gold" />
          <p className="mt-6 max-w-md leading-relaxed text-ivory/80">Have an idea, a business website requirement, or a web application in mind? Tell me about your project. Let's discuss how I can help.</p>
          <a href={`mailto:${personal.email}`} className="mt-8 block break-all text-xl text-gold underline-offset-4 hover:underline">{personal.email}</a>
          <a href={`mailto:${personal.email}`} className="btn btn-line mt-6"><Mail size={16} />Send an Email</a>
        </Reveal>
        <Reveal delay={0.1}><EnquiryForm /></Reveal>
      </div>
    </section>
  )
}
