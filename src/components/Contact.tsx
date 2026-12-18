import { useState, type FormEvent } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Mail, MessageCircle, MessagesSquare } from 'lucide-react'

export const whatsappHref =
  'https://wa.me/254798303978?text=Hello%20VEXNOVA%20LABS%2C%20I%27d%20like%20to%20enquire%20about%20a%20service.'
export const emailHref =
  'mailto:vexnovaservice@gmail.com?subject=VEXNOVA%20LABS%20service%20enquiry'

const ease = [0.16, 1, 0.3, 1] as const

const steps = [
  { n: '01', title: 'Send a message', text: 'Tell us your name and the service you need.' },
  { n: '02', title: 'Talk it through', text: 'We discuss scope, timing and what success looks like.' },
  { n: '03', title: 'Get moving', text: 'You get a clear plan and a team ready to start.' },
]

export function Contact() {
  const reducedMotion = useReducedMotion()
  const reveal = (delay = 0) =>
    reducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: { duration: 0.8, ease, delay },
        }

  return (
    <section id="contact" className="bg-background py-24 text-foreground sm:py-32" aria-labelledby="contact-heading">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <motion.div {...reveal()} className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div className="min-w-0">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">Contact</p>
            <h2 id="contact-heading" className="max-w-4xl text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
              Let&apos;s build what&apos;s next.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
              Choose a service, describe what you need, and discuss scope and next steps with VEXNOVA LABS.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-14 w-fit items-center gap-3 rounded-full bg-primary px-7 py-4 text-base font-semibold text-primary-foreground transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-enquiry-purple"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              Chat on WhatsApp
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
            <a
              href={emailHref}
              className="inline-flex min-h-14 w-fit items-center gap-3 rounded-full border border-border px-7 py-4 text-base font-semibold transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-enquiry-purple"
            >
              <Mail className="h-5 w-5" aria-hidden="true" />
              Email us
            </a>
          </div>
        </motion.div>

        <WhatsAppEnquiryForm />

        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-12">
          <motion.article
            {...reveal(0.05)}
            className="relative flex min-h-[26rem] flex-col justify-between overflow-hidden rounded-[2rem] p-8 text-white sm:p-10 md:col-span-2 lg:col-span-6"
            style={{ backgroundImage: 'var(--gradient-enquiry-primary)' }}
          >
            <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full border-[28px] border-white/15" aria-hidden="true" />
            <div className="pointer-events-none absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-enquiry-yellow/40 blur-3xl" aria-hidden="true" />
            <span className="relative inline-flex w-fit items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] backdrop-blur-md">
              <MessageCircle className="h-4 w-4" aria-hidden="true" /> Start here
            </span>
            <div className="relative">
              <h3 className="max-w-md text-3xl font-bold leading-tight tracking-tight sm:text-4xl">Tell us what you&apos;re building.</h3>
              <p className="mt-4 max-w-md text-base leading-relaxed text-white/85">
                Message VEXNOVA LABS on WhatsApp with your name, the service you&apos;re interested in and what you need help with.
              </p>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-enquiry-purple transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Open WhatsApp
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
              <p className="mt-3 text-xs text-white/70">Opens in a new tab.</p>
            </div>
          </motion.article>

          <motion.article
            {...reveal(0.12)}
            className="flex min-h-[26rem] flex-col justify-between rounded-[2rem] p-8 text-enquiry-ink sm:p-10 lg:col-span-3"
            style={{ backgroundImage: 'var(--gradient-enquiry-soft)' }}
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/60">
              <MessagesSquare className="h-7 w-7" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-2xl font-bold tracking-tight">Project discussion</h3>
              <p className="mt-3 text-base leading-relaxed opacity-80">Choose a service and describe the outcome you want to create.</p>
            </div>
          </motion.article>

          <motion.article {...reveal(0.19)} className="flex min-h-[26rem] flex-col rounded-[2rem] bg-secondary p-8 sm:p-10 lg:col-span-3">
            <h3 className="text-2xl font-bold tracking-tight">What happens next</h3>
            <ol className="mt-8 space-y-6">
              {steps.map(step => (
                <li key={step.n} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                  <span className="text-sm font-semibold text-enquiry-purple">{step.n}</span>
                  <div className="min-w-0">
                    <p className="font-semibold">{step.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </motion.article>
        </div>

        <motion.div
          {...reveal(0.25)}
          className="mt-5 grid gap-4 rounded-[2rem] border border-border px-8 py-6 sm:flex sm:items-center sm:justify-between"
        >
          <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-secondary">
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-sm text-muted-foreground">Contact</p>
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="text-lg font-semibold hover:underline">Message us on WhatsApp</a>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">Based in Kenya · WhatsApp or email</p>
        </motion.div>
      </div>
    </section>
  )
}

function WhatsAppEnquiryForm() {
  const [name, setName] = useState('')
  const [service, setService] = useState('General enquiry')
  const [details, setDetails] = useState('')

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const message = [
      'Hello VEXNOVA LABS, I would like to make an enquiry.',
      `Name: ${name.trim()}`,
      `Service: ${service}`,
      `What I need: ${details.trim()}`,
    ].join('\\n')
    window.open(`https://wa.me/254798303978?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
  }

  const fieldClass = 'mt-2 min-h-12 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition focus-visible:ring-2 focus-visible:ring-enquiry-purple'

  return (
    <form onSubmit={submit} className="mt-10 grid gap-5 rounded-3xl border border-border bg-card p-6 sm:grid-cols-2 sm:p-8" aria-label="WhatsApp enquiry form">
      <div className="sm:col-span-2">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Start an enquiry</p>
        <h3 className="mt-2 text-2xl font-bold tracking-tight">Tell us what you need.</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">This form prepares a message and opens WhatsApp. Nothing is submitted or stored on this website.</p>
      </div>
      <label className="block text-sm font-semibold" htmlFor="contact-name">Your name
        <input id="contact-name" name="name" required maxLength={80} autoComplete="name" value={name} onChange={event => setName(event.target.value)} className={fieldClass} placeholder="Your name" />
      </label>
      <label className="block text-sm font-semibold" htmlFor="contact-service">Service
        <select id="contact-service" name="service" value={service} onChange={event => setService(event.target.value)} className={fieldClass}>
          <option>General enquiry</option>
          <option>Computer and network support</option>
          <option>Digital-skills training</option>
          <option>Website or software development</option>
          <option>Automation and AI concepts</option>
          <option>Hotel or school systems</option>
          <option>Other</option>
        </select>
      </label>
      <label className="block text-sm font-semibold sm:col-span-2" htmlFor="contact-details">What would you like help with?
        <textarea id="contact-details" name="details" required minLength={10} maxLength={1500} rows={4} value={details} onChange={event => setDetails(event.target.value)} className={fieldClass} placeholder="Briefly describe what you need..." />
      </label>
      <div className="sm:col-span-2">
        <button type="submit" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-enquiry-purple sm:w-auto">
          Continue in WhatsApp
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </form>
  )
}
