import { useMemo, useState } from 'react'
import { ArrowRight, Mail, MapPin, Phone, Globe, Building2 } from 'lucide-react'
import PageHero from '../components/PageHero'
import OfficeMap from '../components/OfficeMap'
import { companyProfile } from '../data/siteContent'
import { submitContactForm } from '../lib/supabase'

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
    }
  }

  return (
    <>
      <PageHero title="Contact Us" description="Connect with Adhvik Infra Projects Pvt Ltd for project consultations, infrastructure planning, and civil contracting discussions." breadcrumb="Contact" />

      <section className="section-shell py-16 md:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr]">
          <div className="space-y-6">
            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-soft">
              <div className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-sand">Get in touch</div>
              <h2 className="text-3xl font-black tracking-tight text-navy">Let’s discuss your next infrastructure requirement</h2>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-soft">
              <div className="space-y-5 text-sm text-slate-600">
                {contactDetails.map((item) => {
                  const Icon = item.icon
                  return (
                    <div key={item.label} className="rounded-2xl border border-slate-200 bg-concrete p-4">
                      <div className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-sand">
                        <Icon size={16} />
                        {item.label}
                      </div>
                      <div className="space-y-2">
                        {item.value.map((entry) => (
                          <div key={entry}>
                            {item.label === 'Website' ? (
                              <a href={item.href(entry)} target="_blank" rel="noreferrer" className="text-base font-medium text-navy hover:text-[#0d3f66]">
                                {entry}
                              </a>
                            ) : (
                              <a href={item.href(entry)} className="text-base font-medium text-navy hover:text-[#0d3f66]">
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
            </div>

            <div className="rounded-3xl border border-[#D6D3CE] bg-[#252525] p-7 text-white shadow-soft">
              <div className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-sand">
                <MapPin size={16} />
                Registered Office
              </div>
              <p className="text-sm leading-8 text-slate-200">{companyProfile.registeredOffice}</p>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-soft">
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <div className="mb-2 text-xs font-semibold uppercase tracking-[0.28em] text-sand">Send an inquiry</div>
                <h3 className="text-2xl font-black text-navy">Request a project consultation</h3>
              </div>
              <div className="hidden h-12 w-12 items-center justify-center rounded-xl bg-concrete text-navy md:flex">
                <Building2 size={22} />
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 md:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-slate-700">Name *</span>
                  <input name="name" value={form.name} onChange={handleChange} required className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition focus:border-navy focus:bg-white" placeholder="Your name" />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-slate-700">Email *</span>
                  <input type="email" name="email" value={form.email} onChange={handleChange} required className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition focus:border-navy focus:bg-white" placeholder="you@example.com" />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-slate-700">Phone</span>
                  <input name="phone" value={form.phone} onChange={handleChange} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition focus:border-navy focus:bg-white" placeholder="+91 ..." />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-slate-700">Company</span>
                  <input name="company" value={form.company} onChange={handleChange} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition focus:border-navy focus:bg-white" placeholder="Your company" />
                </label>
              </div>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-700">Message *</span>
                <textarea name="message" value={form.message} onChange={handleChange} required rows="6" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition focus:border-navy focus:bg-white" placeholder="Tell us about your infrastructure or construction requirement" />
              </label>

              {status.message && (
                <div className={`rounded-xl border px-4 py-3 text-sm ${status.type === 'success' ? 'border-emerald-200 bg-emerald-50 text-emerald-800' : 'border-red-200 bg-red-50 text-red-800'}`}>
                  {status.message}
                </div>
              )}

              <button type="submit" disabled={loading} className="inline-flex items-center gap-2 rounded-md bg-navy px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#071f2d] disabled:cursor-not-allowed disabled:opacity-70">
                {loading ? 'Sending inquiry...' : 'Send Inquiry'}
                {!loading && <ArrowRight size={16} />}
              </button>
            </form>
          </div>
        </div>
      </section>

      <section className="section-shell pb-20">
        <div className="rounded-md border border-slate-200 bg-concrete p-7 shadow-soft">
          <div className="grid gap-6 md:grid-cols-[1fr_0.9fr] md:items-center">
            <div>
              <div className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-sand">Location area</div>
              <h3 className="text-2xl font-black text-navy">Registered office in Hyderabad</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">Our registered office is located in Ameerpet, Hyderabad. The map below shows the exact area and address for project coordination and client meetings.</p>
            </div>
            <div className="rounded-md border border-slate-200 bg-white p-3">
              <div className="mb-3 flex items-center gap-3 text-slate-700">
                <MapPin size={20} className="text-sand" />
                <span className="text-sm font-semibold uppercase tracking-[0.2em]">Hyderabad, Telangana</span>
              </div>
              <OfficeMap />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
