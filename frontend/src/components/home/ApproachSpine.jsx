import { useRef } from 'react'
import { ClipboardList, HardHat, Landmark, ShieldCheck } from 'lucide-react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { Reveal } from '../motion/Reveal'
import SpotlightLayers from '../motion/Spotlight'
import { useSpotlight } from '../motion/useSpotlight'

const steps = [
  { icon: ClipboardList, title: 'Planning & coordination', body: 'Clear schedules, coordinated execution, and disciplined field oversight.' },
  { icon: HardHat, title: 'Site execution', body: 'Safety-led construction processes driven by quality assurance and accountability.' },
  { icon: Landmark, title: 'Structural integrity', body: 'Long-term asset value created through robust design-informed execution.' },
  { icon: ShieldCheck, title: 'Quality assurance', body: 'Measured inspections and performance-focused delivery from start to handover.' },
]

const CORNERS = [
  'left-0 top-0 border-l-2 border-t-2 rounded-tl-3xl',
  'right-0 top-0 border-r-2 border-t-2 rounded-tr-3xl',
  'bottom-0 left-0 border-b-2 border-l-2 rounded-bl-3xl',
  'bottom-0 right-0 border-b-2 border-r-2 rounded-br-3xl',
]

function Step({ step, index, beam, reduce }) {
  const at = (index + 0.5) / steps.length
  const lit = useTransform(beam, [at - 0.04, at], [0, 1], { clamp: true })
  const approach = useTransform(beam, [at - 0.25, at], [0, 1], { clamp: true })
  const rotateX = useTransform(approach, [0, 1], [12, 0])
  const y = useTransform(approach, [0, 1], [48, 0])
  const opacity = useTransform(approach, [0, 0.85], [0.45, 1])
  const barScale = useTransform(approach, [0, 1], [0, 1])
  const readout = useTransform(approach, (value) => `${String(Math.round(value * 100)).padStart(3, '0')}%`)
  const iconColor = useTransform(lit, [0, 1], ['#EA580C', '#080C14'])
  const spotlight = useSpotlight(240)
  const Icon = step.icon
  const right = index % 2 === 1

  return (
    <div className="relative grid md:grid-cols-2 md:gap-24">
      {/* Spine node */}
      <div className="absolute left-5 top-8 z-10 -translate-x-1/2 md:left-1/2">
        <div className="relative flex h-5 w-5 items-center justify-center rounded-full border border-ember bg-[#080C14]">
          <motion.span className="absolute inset-[-1px] rounded-full bg-ember shadow-[0_0_24px_6px_rgba(234,88,12,0.65)]" style={{ opacity: reduce ? 1 : lit }} />
        </div>
      </div>

      <div className={`pl-14 md:pl-0 ${right ? 'md:col-start-2' : 'md:text-right'}`} style={{ perspective: 1100 }}>
        <motion.div
          {...spotlight.handlers}
          className="relative rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8"
          style={reduce ? undefined : { rotateX, y, opacity, transformOrigin: '50% 100%' }}
        >
          <SpotlightLayers spotlight={spotlight} />
          {/* Copper corner brackets pulse once the laser reaches this milestone. */}
          {CORNERS.map((corner) => (
            <motion.span
              key={corner}
              aria-hidden="true"
              className={`pointer-events-none absolute h-7 w-7 border-ember ${corner}`}
              style={{ opacity: reduce ? 1 : lit }}
              animate={reduce ? undefined : { filter: ['drop-shadow(0 0 0px rgba(234,88,12,0))', 'drop-shadow(0 0 8px rgba(234,88,12,0.9))', 'drop-shadow(0 0 0px rgba(234,88,12,0))'] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            />
          ))}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-3xl shadow-[0_30px_60px_-20px_rgba(234,88,12,0.45)]"
            style={{ opacity: reduce ? 1 : lit }}
          />

          <div className={`relative mb-6 flex items-center gap-4 ${right ? '' : 'md:flex-row-reverse'}`}>
            <motion.div
              className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-ember/60"
              style={{ color: reduce ? '#080C14' : iconColor }}
            >
              <motion.span aria-hidden="true" className="absolute inset-0 rounded-xl bg-ember" style={{ opacity: reduce ? 1 : lit }} />
              <Icon size={22} className="relative" />
            </motion.div>
            <span aria-hidden="true" className="font-display text-5xl font-extrabold text-white/20">0{index + 1}</span>
          </div>
          <h3 className="relative font-display text-3xl font-bold uppercase tracking-tight text-white">{step.title}</h3>
          <p className="relative mt-3 text-sm leading-7 text-slate-200">{step.body}</p>

          {/* Live progress telemetry */}
          <div aria-hidden="true" className="relative mt-6 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
            <span>Stage 0{index + 1}</span>
            <span className="relative h-px flex-1 overflow-hidden bg-white/15">
              <motion.span className="absolute inset-0 origin-left bg-ember" style={{ scaleX: reduce ? 1 : barScale }} />
            </span>
            <motion.span className="tabular-nums text-ember">{reduce ? '100%' : readout}</motion.span>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

/** Dark blueprint band: a copper laser spine draws down with scroll and lights each milestone as it passes. */
export default function ApproachSpine() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.75', 'end 0.55'] })
  const beam = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 })
  const headTop = useTransform(beam, (value) => `${value * 100}%`)

  return (
    <section className="relative overflow-hidden bg-[#080C14] py-24 text-white md:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-blueprint bg-[size:48px_48px]" />
      <div className="section-shell relative">
        <Reveal className="mx-auto max-w-3xl md:text-center">
          <div className="eyebrow mb-4 text-ember">Our approach</div>
          <h2 className="display-lg text-[#FFFFFF]">From planning to performance</h2>
        </Reveal>

        <div ref={ref} className="relative mt-16 space-y-10 md:mt-24 md:space-y-4">
          <div aria-hidden="true" className="absolute bottom-0 left-5 top-0 w-px -translate-x-1/2 bg-white/10 md:left-1/2" />
          <motion.div
            aria-hidden="true"
            className="absolute bottom-0 left-[19px] top-0 w-[2px] origin-top bg-ember shadow-[0_0_18px_2px_rgba(234,88,12,0.7)] md:left-[calc(50%-1px)]"
            style={{ scaleY: reduce ? 1 : beam }}
          />
          {!reduce && (
            <motion.div
              aria-hidden="true"
              className="absolute left-5 z-20 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_20px_8px_rgba(234,88,12,0.85)] md:left-1/2"
              style={{ top: headTop }}
            />
          )}
          {steps.map((step, index) => (
            <Step key={step.title} step={step} index={index} beam={reduce ? scrollYProgress : beam} reduce={reduce} />
          ))}
        </div>
      </div>
    </section>
  )
}
