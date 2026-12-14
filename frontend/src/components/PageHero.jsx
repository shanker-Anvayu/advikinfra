import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { MaskLine } from './motion/Reveal'
import { EASE_OUT, useEnterDelay, useIsDesktop } from './motion/hooks'
import { sitePhotos } from '../data/sitePhotos'

/** Dark architectural banner shared by every inner route: site photo, blueprint grid, masked display title. */
export default function PageHero({ title, description, breadcrumb = 'Home', image = sitePhotos.railYard }) {
  const reduce = useReducedMotion()
  const isDesktop = useIsDesktop()
  const enterDelay = useEnterDelay()
  const { scrollY } = useScroll()
  const imageY = useTransform(scrollY, [0, 600], ['0%', '20%'])
  const fade = (delay) => ({
    initial: reduce ? false : { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay: enterDelay + delay, ease: EASE_OUT },
  })
  const long = String(title || '').length > 48

  return (
    <section className="relative isolate overflow-hidden bg-obsidian pb-16 pt-36 text-white md:pb-24 md:pt-44" style={{ backgroundColor: '#05070B' }}>
      <motion.div className="absolute inset-0" style={isDesktop && !reduce ? { y: imageY } : undefined}>
        <img src={image.src} alt="" className="h-full w-full object-cover opacity-45 animate-slow-zoom" decoding="async" />
      </motion.div>
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,#05070B_10%,rgba(5,7,11,0.6)_60%,rgba(5,7,11,0.35)_100%)]" />
      <div aria-hidden="true" className="absolute inset-0 bg-blueprint bg-[size:56px_56px]" />
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px origin-left bg-ember"
        initial={reduce ? false : { scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.2, delay: enterDelay + 0.1, ease: EASE_OUT }}
      />
      <div className="section-shell relative">
        <motion.div className="eyebrow flex items-center gap-3 text-ember" {...fade(0)}>
          <span aria-hidden="true" className="h-px w-8 bg-ember" />
          {breadcrumb}
        </motion.div>
        <h1 className={`mt-5 max-w-5xl font-display font-extrabold uppercase leading-[0.95] tracking-[-0.02em] text-white ${long ? 'text-[clamp(2rem,3.6vw,3.25rem)]' : 'text-[clamp(3rem,6.5vw,6rem)] leading-[0.9]'}`}>
          <MaskLine delay={0.05}>{title}</MaskLine>
        </h1>
        {description && (
          <motion.p className="mt-6 max-w-2xl text-base leading-7 text-white/75 md:text-lg" {...fade(0.2)}>
            {description}
          </motion.p>
        )}
      </div>
    </section>
  )
}
