import { useEffect, useMemo, useState } from 'react'
import { ArrowRight, Check, Mail, MapPin, Phone, Globe, Building2 } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import PageHero from '../components/PageHero'
import OfficeMap from '../components/OfficeMap'
import { companyProfile } from '../data/siteContent'
import { submitContactForm } from '../lib/supabase'
import { Reveal, Stagger, StaggerItem } from '../components/motion/Reveal'
import { EASE_OUT } from '../components/motion/hooks'
import { sitePhotos } from '../data/sitePhotos'

const initialForm = {
  name: '',
  email: '',
  phone: '',
  company: '',
  message: '',
}

export default function ContactPage() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState({ type: '', message: '' })
  const [loading, setLoading] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [justSent, setJustSent] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (!justSent) return undefined
    const timer = window.setTimeout(() => setJustSent(false), 2600)
    return () => window.clearTimeout(timer)
  }, [justSent])

  const contactDetails = useMemo(
    () => [
      {
        label: 'Phone',
        value: companyProfile.phones,
        icon: Phone,
        href: (value) => `tel:${value.replace(/\s+/g, '').replace(/\+/g, '')}`,
      },
      {
        label: 'Email',
        value: companyProfile.emails,
        icon: Mail,
        href: (value) => `mailto:${value}`,
      },
      {
        label: 'Website',
        value: companyProfile.websites,
        icon: Globe,
        href: (value) => `https://${value.replace(/^https?:\/\//i, '')}`,
      },
    ],
    [],
  )

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const trimmedName = form.name.trim()
    const trimmedEmail = form.email.trim()
    const trimmedMessage = form.message.trim()

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus({ type: 'error', message: 'Please complete the required fields before submitting.' })
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(trimmedEmail)) {
      setStatus({ type: 'error', message: 'Please enter a valid email address.' })
      return
    }

    if (isSubmitting) {
      return
    }

    setIsSubmitting(true)
    setLoading(true)
    setStatus({ type: '', message: '' })

    const result = await submitContactForm({
      name: trimmedName,
      email: trimmedEmail,
      phone: form.phone.trim(),
      company: form.company.trim(),
      message: trimmedMessage,
    })

    setStatus({
      type: result.ok ? 'success' : 'error',
      message: result.message,
    })
    setLoading(false)
    setIsSubmitting(false)

    if (result.ok) {
      setForm(initialForm)
      setJustSent(true)
    }
  }

  return (
    <>
      <PageHero title="Contact Us" description="Connect with Adhvik Infra Projects Pvt Ltd for project consultations, infrastructure planning, and civil contracting discussions." breadcrumb="Contact" image={sitePhotos.pedestals} />

      <section className="section-shell py-16 md:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr]">
          <Stagger className="space-y-4 self-start rounded-[2rem] bg-obsidian p-4 text-white shadow-[0_30px_60px_rgba(5,7,11,0.25)] sm:p-6" stagger={0.1}>
            <StaggerItem className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
              <div className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-sand">Get in touch</div>
              <h2 className="font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-white">Let’s discuss your next infrastructure requirement</h2>
            </StaggerItem>

            <StaggerItem className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
              <div className="space-y-4 text-sm text-white/70">
                {contactDetails.map((item) => {
                  const Icon = item.icon
                  return (
                    <div key={item.label} className="rounded-2xl border border-white/10 bg-black/40 p-4 transition-colors hover:border-ember/50">
                      <div className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-sand">
                        <Icon size={16} />
                        {item.label}
                      </div>
                      <div className="space-y-2">
                        {item.value.map((entry) => (
                          <div key={entry}>
                            {item.label === 'Website' ? (
                              <a href={item.href(entry)} target="_blank" rel="noreferrer" className="link-underline break-all text-base font-medium text-white hover:text-ember">
                                {entry}
                              </a>
                            ) : (
                              <a href={item.href(entry)} className="link-underline break-all text-base font-medium text-white hover:text-ember">
                                {entry}
                              </a>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>
            </StaggerItem>

            <StaggerItem className="rounded-3xl border border-ember/40 bg-ember/10 p-6 text-white">
              <div className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-sand">
                <MapPin size={16} />
                Registered Office
              </div>
              <p className="text-sm leading-8 text-slate-200">{companyProfile.registeredOffice}</p>
            </StaggerItem>
          </Stagger>

          <Reveal className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft sm:p-8" delay={0.15}>
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <div className="mb-2 text-xs font-semibold uppercase tracking-[0.28em] text-sand">Send an inquiry</div>
                <h3 className="font-display text-3xl font-extrabold uppercase tracking-tight text-ink">Request a project consultation</h3>
              </div>
              <div className="hidden h-12 w-12 items-center justify-center rounded-xl bg-concrete text-navy md:flex">
                <Building2 size={22} />
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 md:grid-cols-2">
                <label className="group block">
                  <span className="mb-2 block text-sm font-medium text-slate-700 transition duration-200 group-focus-within:-translate-y-0.5 group-focus-within:text-sand">Name *</span>
                  <input name="name" value={form.name} onChange={handleChange} required className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition focus:border-navy focus:bg-white" placeholder="Your name" />
                </label>

                <label className="group block">
                  <span className="mb-2 block text-sm font-medium text-slate-700 transition duration-200 group-focus-within:-translate-y-0.5 group-focus-within:text-sand">Email *</span>
                  <input type="email" name="email" value={form.email} onChange={handleChange} required className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition focus:border-navy focus:bg-white" placeholder="you@example.com" />
                </label>

                <label className="group block">
                  <span className="mb-2 block text-sm font-medium text-slate-700 transition duration-200 group-focus-within:-translate-y-0.5 group-focus-within:text-sand">Phone</span>
                  <input name="phone" value={form.phone} onChange={handleChange} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition focus:border-navy focus:bg-white" placeholder="+91 ..." />
                </label>

                <label className="group block">
                  <span className="mb-2 block text-sm font-medium text-slate-700 transition duration-200 group-focus-within:-translate-y-0.5 group-focus-within:text-sand">Company</span>
                  <input name="company" value={form.company} onChange={handleChange} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition focus:border-navy focus:bg-white" placeholder="Your company" />
                </label>
              </div>

              <label className="group block">
                <span className="mb-2 block text-sm font-medium text-slate-700 transition duration-200 group-focus-within:-translate-y-0.5 group-focus-within:text-sand">Message *</span>
                <textarea name="message" value={form.message} onChange={handleChange} required rows="6" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition focus:border-navy focus:bg-white" placeholder="Tell us about your infrastructure or construction requirement" />
              </label>

              <AnimatePresence initial={false}>
                {status.message && (
                  <motion.div
                    key={status.type + status.message}
                    className="overflow-hidden"
                    initial={reduce ? false : { height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: EASE_OUT }}
                  >
                    <div role="status" className={`rounded-xl border px-4 py-3 text-sm ${status.type === 'success' ? 'border-emerald-200 bg-emerald-50 text-emerald-800' : 'border-red-200 bg-red-50 text-red-800'}`}>
                      {status.message}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <button type="submit" disabled={loading} className="inline-flex items-center gap-2 overflow-hidden rounded-full bg-ember px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#c2410c] active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-70">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={loading ? 'sending' : 'idle'}
                    className="inline-flex items-center gap-2"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2, ease: EASE_OUT }}
                  >
                    {loading ? 'Sending inquiry...' : 'Send Inquiry'}
                    {!loading && (justSent ? <Check size={16} /> : <ArrowRight size={16} />)}
                  </motion.span>
                </AnimatePresence>
              </button>
            </form>
          </Reveal>
        </div>
      </section>

      <section className="section-shell pb-20">
        <Reveal className="rounded-[2rem] bg-obsidian p-6 text-white md:p-8">
          <div className="grid gap-6 md:grid-cols-[1fr_0.9fr] md:items-center">
            <div>
              <div className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-sand">Location area</div>
              <h3 className="font-display text-3xl font-extrabold uppercase tracking-tight text-white md:text-4xl">Registered office in Hyderabad</h3>
              <p className="mt-3 text-sm leading-7 text-white/70">Our registered office is located in Ameerpet, Hyderabad. The map below shows the exact area and address for project coordination and client meetings.</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
              <div className="mb-3 flex items-center gap-3 text-white/80">
                <MapPin size={20} className="text-sand" />
                <span className="text-sm font-semibold uppercase tracking-[0.2em]">Hyderabad, Telangana</span>
              </div>
              <OfficeMap />
            </div>
          </div>
        </Reveal>
      </section>
    </>
  )
}
