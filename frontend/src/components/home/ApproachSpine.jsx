import { ClipboardList, HardHat, Landmark, ShieldCheck } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { Reveal } from '../motion/Reveal'
import { EASE_OUT } from '../motion/hooks'
import SpotlightLayers from '../motion/Spotlight'
import { useSpotlight } from '../motion/useSpotlight'

const SURFACE = '#080C14'
const CARD = '#111827'

const steps = [
  { icon: ClipboardList, title: 'Planning & coordination', body: 'Clear schedules, coordinated execution, and disciplined field oversight.' },
  { icon: HardHat, title: 'Site execution', body: 'Safety-led construction processes driven by quality assurance and accountability.' },
  { icon: Landmark, title: 'Structural integrity', body: 'Long-term asset value created through robust design-informed execution.' },
  { icon: ShieldCheck, title: 'Quality assurance', body: 'Measured inspections and performance-focused delivery from start to handover.' },
]

function StepCard({ step, index, reduce }) {
  const spotlight = useSpotlight(260)
  const Icon = step.icon
  const delay = (index % 2) * 0.12 + Math.floor(index / 2) * 0.08
  return (
    <div style={{ perspective: 1100 }}>
      <motion.article
        {...spotlight.handlers}
        className="relative flex h-full flex-col overflow-hidden rounded-3xl p-7 md:p-9"
        style={{ backgroundColor: CARD, border: '1px solid rgba(255,255,255,0.16)', transformOrigin: '50% 100%' }}
        initial={reduce ? false : { opacity: 0, rotateX: 14, y: 48 }}
        whileInView={reduce ? undefined : { opacity: 1, rotateX: 0, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: EASE_OUT, delay }}
      >
        {/* Copper top accent line draws in with the card */}
        <motion.span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[3px] origin-left bg-ember shadow-[0_0_18px_rgba(234,88,12,0.7)]"
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={reduce ? undefined : { scaleX: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: EASE_OUT, delay: delay + 0.25 }}
        />
        <SpotlightLayers spotlight={spotlight} />

        <div className="relative mb-8 flex items-center justify-between gap-4">
          <span className="inline-flex items-center gap-2 rounded-full bg-ember px-3.5 py-1.5 font-mono text-xs font-medium tracking-[0.18em] text-white">
            <span aria-hidden="true">STEP</span> 0{index + 1}
          </span>
          <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-ember/50 text-ember">
            <Icon size={22} />
          </span>
        </div>
        <h3 className="relative font-display text-3xl font-bold uppercase tracking-tight text-white md:text-4xl">{step.title}</h3>
        <p className="relative mt-3 text-sm leading-7 md:text-base" style={{ color: '#E2E8F0' }}>
          {step.body}
        </p>
      </motion.article>
    </div>
  )
}

/** Balanced 2×2 grid of the four delivery steps on a deep blueprint surface. */
export default function ApproachSpine() {
  const reduce = useReducedMotion()
  return (
    <section className="relative overflow-hidden py-24 text-white md:py-32" style={{ backgroundColor: SURFACE }}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-blueprint bg-[size:48px_48px]" />
      <div className="section-shell relative">
        <Reveal className="mx-auto max-w-3xl md:text-center">
          <div className="eyebrow mb-4 text-ember">Our approach</div>
          <h2 className="display-lg" style={{ color: '#FFFFFF' }}>
            From planning to performance
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 md:mt-20 md:grid-cols-2 md:gap-6">
          {steps.map((step, index) => (
            <StepCard key={step.title} step={step} index={index} reduce={reduce} />
          ))}
        </div>
      </div>
    </section>
  )
}
