import { useRef } from 'react'
import { ClipboardList, HardHat, Landmark, ShieldCheck } from 'lucide-react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { Reveal } from '../motion/Reveal'

const steps = [
  { icon: ClipboardList, title: 'Planning & coordination', body: 'Clear schedules, coordinated execution, and disciplined field oversight.' },
  { icon: HardHat, title: 'Site execution', body: 'Safety-led construction processes driven by quality assurance and accountability.' },
  { icon: Landmark, title: 'Structural integrity', body: 'Long-term asset value created through robust design-informed execution.' },
  { icon: ShieldCheck, title: 'Quality assurance', body: 'Measured inspections and performance-focused delivery from start to handover.' },
]

function Step({ step, index, beam, reduce }) {
  const at = (index + 0.5) / steps.length
  const lit = useTransform(beam, [at - 0.05, at], [0, 1])
  const rotateX = useTransform(beam, [at - 0.28, at], [26, 0])
  const y = useTransform(beam, [at - 0.28, at], [60, 0])
  const opacity = useTransform(beam, [at - 0.28, at - 0.02], [0.3, 1])
  const lift = useTransform(lit, [0, 1], [0, 1])
  const iconColor = useTransform(lit, [0, 1], ['#EA580C', '#05070B'])
  const Icon = step.icon
  const right = index % 2 === 1

  return (
    <div className="relative grid md:grid-cols-2 md:gap-24">
      {/* Spine node */}
      <div className="absolute left-5 top-8 z-10 -translate-x-1/2 md:left-1/2">
        <div className="relative flex h-5 w-5 items-center justify-center rounded-full border border-ember bg-obsidian">
          <motion.span className="absolute inset-[-1px] rounded-full bg-ember shadow-[0_0_24px_6px_rgba(234,88,12,0.65)]" style={{ opacity: reduce ? 1 : lit }} />
        </div>
      </div>

      <div className={`pl-14 md:pl-0 ${right ? 'md:col-start-2' : 'md:text-right'}`} style={{ perspective: 1200 }}>
        <motion.div
          className="relative rounded-3xl border border-white/10 bg-white/[0.04] p-6 text-white md:p-8"
          style={reduce ? undefined : { rotateX, y, opacity, transformOrigin: '50% 100%' }}
        >
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-3xl border border-ember/60 shadow-[0_30px_60px_-20px_rgba(234,88,12,0.45)]"
            style={{ opacity: reduce ? 1 : lift }}
          />
          <div className={`mb-6 flex items-center gap-4 ${right ? '' : 'md:flex-row-reverse'}`}>
            <motion.div
              className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-ember/60"
              style={{ color: reduce ? '#05070B' : iconColor }}
            >
              <motion.span aria-hidden="true" className="absolute inset-0 rounded-xl bg-ember" style={{ opacity: reduce ? 1 : lit }} />
              <Icon size={22} className="relative" />
            </motion.div>
            <span aria-hidden="true" className="font-display text-5xl font-extrabold text-white/15">0{index + 1}</span>
          </div>
          <h3 className="font-display text-3xl font-bold uppercase tracking-tight">{step.title}</h3>
          <p className="mt-3 text-sm leading-7 text-slate-300">{step.body}</p>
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
    <section className="relative overflow-hidden bg-obsidian py-24 md:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-blueprint bg-[size:48px_48px]" />
      <div className="section-shell relative">
        <Reveal className="mx-auto max-w-3xl md:text-center">
          <div className="eyebrow mb-4 text-ember">Our approach</div>
          <h2 className="display-lg text-white">From planning to performance</h2>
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
