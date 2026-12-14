import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import PageHero from '../components/PageHero'
import SectionHeader from '../components/SectionHeader'
import { services } from '../data/siteContent'
import { ArrowRight, Building2, ClipboardList, Droplets, HardHat, Landmark, Road } from 'lucide-react'
import { Reveal, Stagger, StaggerItem } from '../components/motion/Reveal'
import { sitePhotos } from '../data/sitePhotos'

const iconMap = {
  Building2,
  Road,
  HardHat,
  Landmark,
  Droplets,
  ClipboardList,
}

const deliverySteps = ['Planning & Design Coordination', 'Execution Planning', 'Site Supervision', 'Final Handover & Quality Review']

function MilestoneStep({ step, index, total, progress, reduce }) {
  const segment = 1 / total
  // Disc lights as the line arrives; the connector to the next disc fills over the following segment.
  const lit = useTransform(progress, [index * segment, index * segment + 0.08], [0, 1])
  const numberColor = useTransform(lit, [0, 1], ['#C96B3C', '#252525'])
  const connector = useTransform(progress, [index * segment, (index + 1) * segment], [0, 1])
  const isLast = index === total - 1

  return (
    <div className="relative flex items-start gap-4 rounded-2xl border border-slate-200 bg-concrete p-6 md:block">
      {!isLast && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-[43px] top-[64px] z-10 h-[calc(100%-16px)] w-[2px] bg-slate-300/70 md:left-[64px] md:top-[43px] md:h-[2px] md:w-[calc(100%-16px)]"
        >
          <motion.span
            className="block h-full w-full origin-top bg-sand [transform:scaleY(var(--fill))] md:origin-left md:[transform:scaleX(var(--fill))]"
            style={{ '--fill': reduce ? 1 : connector }}
          />
        </span>
      )}
      <motion.div
        className="relative z-20 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-sand bg-white font-bold md:mb-4"
        style={{ color: reduce ? '#252525' : numberColor }}
      >
        <motion.span aria-hidden="true" className="absolute inset-0 rounded-full bg-sand" style={{ opacity: reduce ? 1 : lit }} />
        <span className="relative">0{index + 1}</span>
      </motion.div>
      <h3 className="pt-2 text-base font-bold text-navy md:pt-0">{step}</h3>
    </div>
  )
}

function DeliveryMilestones() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.45'] })

  return (
    <div ref={ref} className="mt-10 grid gap-6 md:grid-cols-4">
      {deliverySteps.map((step, index) => (
        <MilestoneStep key={step} step={step} index={index} total={deliverySteps.length} progress={scrollYProgress} reduce={reduce} />
      ))}
    </div>
  )
}

export default function ServicesPage() {
  return (
    <>
      <PageHero title="Our Services" description="Specialized civil engineering and infrastructure capabilities built around quality, reliability, and safe execution." breadcrumb="Services" image={sitePhotos.frameBuildingCrane} />

      <section className="section-shell py-16 md:py-20">
        <Reveal>
          <SectionHeader
            eyebrow="Core capabilities"
            title="End-to-end engineering and infrastructure support"
            description="Adhvik Infra Projects Pvt Ltd delivers civil engineering services across public, commercial, and industrial domains with a strong focus on execution quality and operational reliability."
          />
        </Reveal>

        <Stagger className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3" stagger={0.08}>
          {services.map((service) => {
            const Icon = iconMap[service.icon] || Building2
            return (
              <StaggerItem key={service.title} className="h-full">
                <div className="group relative h-full overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-slate-300">
                  <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-sand transition-transform duration-500 ease-out group-hover:scale-x-100" />
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-navy text-white transition-colors duration-300 group-hover:bg-sand">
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
              </StaggerItem>
            )
          })}
        </Stagger>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="section-shell">
          <Reveal>
            <SectionHeader
              eyebrow="Delivery model"
              title="A disciplined process from planning to handover"
            />
          </Reveal>
          <DeliveryMilestones />
          <div className="mt-10 flex items-center justify-center">
            <Link to="/contact" className="group inline-flex items-center gap-2 rounded-md bg-navy px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#071f2d] active:scale-[0.97]">
              Talk to our team <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
