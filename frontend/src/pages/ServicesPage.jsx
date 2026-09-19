import PageHero from '../components/PageHero'
import SectionHeader from '../components/SectionHeader'
import { services } from '../data/siteContent'
import { ArrowRight, Building2, ClipboardList, Droplets, HardHat, Landmark, Road } from 'lucide-react'

const iconMap = {
  Building2,
  Road,
  HardHat,
  Landmark,
  Droplets,
  ClipboardList,
}

export default function ServicesPage() {
  return (
    <>
      <PageHero title="Our Services" description="Specialized civil engineering and infrastructure capabilities built around quality, reliability, and safe execution." breadcrumb="Services" />

      <section className="section-shell py-16 md:py-20">
        <SectionHeader
          eyebrow="Core capabilities"
          title="End-to-end engineering and infrastructure support"
          description="Adhvik Infra Projects Pvt Ltd delivers civil engineering services across public, commercial, and industrial domains with a strong focus on execution quality and operational reliability."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => {
            const Icon = iconMap[service.icon] || Building2
            return (
              <div key={service.title} className="rounded-3xl border border-slate-200 bg-white p-7 shadow-soft">
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-navy text-white">
                  <Icon size={24} />
                </div>
                <h3 className="text-xl font-bold text-navy">{service.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{service.description}</p>
                <ul className="mt-5 space-y-2 text-sm text-slate-600">
                  {service.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-sand" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="section-shell">
          <SectionHeader
            eyebrow="Delivery model"
            title="A disciplined process from planning to handover"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-4">
            {['Planning & Design Coordination', 'Execution Planning', 'Site Supervision', 'Final Handover & Quality Review'].map((step, index) => (
              <div key={step} className="rounded-2xl border border-slate-200 bg-concrete p-6">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-sand font-bold text-navy">
                  0{index + 1}
                </div>
                <h3 className="text-base font-bold text-navy">{step}</h3>
              </div>
            ))}
          </div>
          <div className="mt-10 flex items-center justify-center">
            <button type="button" className="inline-flex items-center gap-2 rounded-md bg-navy px-5 py-3 text-sm font-semibold text-white">
              Talk to our team <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>
    </>
  )
}
