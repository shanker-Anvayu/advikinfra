import { useRef } from 'react'
import { ClipboardList, HardHat, Landmark, ShieldCheck } from 'lucide-react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { Reveal } from '../motion/Reveal'
import SpotlightLayers from '../motion/Spotlight'
import { useSpotlight } from '../motion/useSpotlight'

const SURFACE = '#080C14'
const CARD = '#111827'
const BODY = '#E2E8F0'

const steps = [
  { icon: ClipboardList, title: 'Planning & coordination', body: 'Clear schedules, coordinated execution, and disciplined field oversight.' },
  { icon: HardHat, title: 'Site execution', body: 'Safety-led construction processes driven by quality assurance and accountability.' },
  { icon: Landmark, title: 'Structural integrity', body: 'Long-term asset value created through robust design-informed execution.' },
  { icon: ShieldCheck, title: 'Quality assurance', body: 'Measured inspections and performance-focused delivery from start to handover.' },
]

function Milestone({ step, index, beam, reduce }) {
  // The beam reaches this node at the centre of its slot; the card un-tilts on the approach.
  const at = (index + 0.5) / steps.length
  const lit = useTransform(beam, [at - 0.04, at], [0, 1], { clamp: true })
  const approach = useTransform(beam, [at - 0.22, at], [0, 1], { clamp: true })
  const rotateX = useTransform(approach, [0, 1], [12, 0])
  const y = useTransform(approach, [0, 1], [36, 0])
  const opacity = useTransform(approach, [0, 1], [0.5, 1])
  const borderColor = useTransform(lit, [0, 1], ['rgba(255,255,255,0.16)', 'rgba(234,88,12,0.7)'])
  const glow = useTransform(lit, [0, 1], ['0 0 0 rgba(234,88,12,0)', '0 24px 60px -24px rgba(234,88,12,0.55)'])
  const nodeColor = useTransform(lit, [0, 1], ['#EA580C', '#FFFFFF'])
  const spotlight = useSpotlight(260)
  const Icon = step.icon

  return (
    <li className="relative pl-16 md:pl-24">
      {/* Milestone node on the laser line */}
      <div className="absolute left-0 top-7 flex h-10 w-10 items-center justify-center md:top-9 md:h-12 md:w-12">
        <div className="absolute inset-0 rounded-full border border-ember/60" style={{ backgroundColor: SURFACE }} />
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-ember shadow-[0_0_28px_6px_rgba(234,88,12,0.6)]"
          style={{ opacity: reduce ? 1 : lit }}
        />
        <motion.span className="relative font-mono text-xs font-medium md:text-sm" style={{ color: reduce ? '#FFFFFF' : nodeColor }}>
          0{index + 1}
        </motion.span>
      </div>

      <div style={{ perspective: 1100 }}>
        <motion.article
          {...spotlight.handlers}
          className="relative overflow-hidden rounded-3xl p-7 md:p-9"
          style={{
            backgroundColor: CARD,
            border: '1px solid',
            borderColor: reduce ? 'rgba(234,88,12,0.7)' : borderColor,
            boxShadow: reduce ? undefined : glow,
            transformOrigin: '50% 0%',
            ...(reduce ? {} : { rotateX, y, opacity }),
          }}
        >
          <motion.span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[3px] origin-left bg-ember"
            style={{ scaleX: reduce ? 1 : approach }}
          />
          <SpotlightLayers spotlight={spotlight} />
          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-7">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-ember/50 text-ember">
              <Icon size={22} />
            </span>
            <div>
              <h3 className="font-display text-3xl font-bold uppercase tracking-tight text-white md:text-4xl">{step.title}</h3>
              <p className="mt-3 text-sm leading-7 md:text-base" style={{ color: BODY }}>
                {step.body}
              </p>
            </div>
          </div>
        </motion.article>
      </div>
    </li>
  )
}

/** Centred milestone track: a scroll-scrubbed copper laser runs down its left edge and lights each step. */
export default function ApproachSpine() {
  const trackRef = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start 0.7', 'end 0.6'] })
  const beam = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 })
  const headTop = useTransform(beam, (value) => `${value * 100}%`)

  return (
    <section className="relative overflow-hidden py-24 text-white md:py-32" style={{ backgroundColor: SURFACE }}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-blueprint bg-[size:48px_48px]" />
      <div className="section-shell relative">
        <Reveal className="mx-auto max-w-4xl">
          <div className="eyebrow mb-4 text-ember">Our approach</div>
          <h2 className="display-lg" style={{ color: '#FFFFFF' }}>
            From planning to performance
          </h2>
        </Reveal>

        <div ref={trackRef} className="relative mx-auto mt-14 max-w-4xl md:mt-20">
          {/* Laser rail + scrubbed copper beam, centred on the 40px / 48px nodes */}
          <div aria-hidden="true" className="absolute bottom-0 left-5 top-0 w-px -translate-x-1/2 bg-white/15 md:left-6" />
          <motion.div
            aria-hidden="true"
            className="absolute bottom-0 left-[19px] top-0 w-[2px] origin-top bg-ember shadow-[0_0_18px_2px_rgba(234,88,12,0.75)] md:left-[23px]"
            style={{ scaleY: reduce ? 1 : beam }}
          />
          {!reduce && (
            <motion.div
              aria-hidden="true"
              className="absolute left-5 z-10 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_20px_8px_rgba(234,88,12,0.85)] md:left-6"
              style={{ top: headTop }}
            />
          )}
          <ol className="relative space-y-6 md:space-y-8">
            {steps.map((step, index) => (
              <Milestone key={step.title} step={step} index={index} beam={reduce ? scrollYProgress : beam} reduce={reduce} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
