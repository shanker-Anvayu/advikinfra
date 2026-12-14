import { motion, useReducedMotion } from 'motion/react'
import { MaskLine } from './motion/Reveal'
import { EASE_OUT, useEnterDelay } from './motion/hooks'

export default function PageHero({ title, description, breadcrumb = 'Home' }) {
  const reduce = useReducedMotion()
  const enterDelay = useEnterDelay()
  const fade = (delay) => ({
    initial: reduce ? false : { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay: enterDelay + delay, ease: EASE_OUT },
  })

  return (
    <section className="relative overflow-hidden bg-[#F8F7F4] py-20 text-[#252525]">
      <div className="absolute inset-0 bg-hero-grid bg-[size:36px_36px] opacity-20" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(184,155,94,0.12),transparent_38%)]" />
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px origin-left bg-[#D6D3CE]"
        initial={reduce ? false : { scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.1, delay: enterDelay + 0.1, ease: EASE_OUT }}
      />
      <div className="section-shell relative">
        <motion.div className="text-xs font-semibold uppercase tracking-[0.28em] text-sand" {...fade(0)}>{breadcrumb}</motion.div>
        <h1 className="mt-4 max-w-3xl text-4xl font-black tracking-tight text-[#252525] md:text-5xl">
          <MaskLine delay={0.05}>{title}</MaskLine>
        </h1>
        {description && <motion.p className="mt-5 max-w-2xl text-base leading-7 text-[#64748B] md:text-lg" {...fade(0.2)}>{description}</motion.p>}
      </div>
    </section>
  )
}
