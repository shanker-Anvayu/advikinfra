import { useRef } from 'react'
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react'

const wrap = (min, max, value) => {
  const range = max - min
  return ((((value - min) % range) + range) % range) + min
}

/**
 * Architectural ticker whose speed follows scroll velocity and whose direction flips when the
 * reader scrolls back up. Decorative duplicate of labels that exist elsewhere on the page.
 */
export default function VelocityTicker({ items, baseVelocity = -2.2, tone = 'ember', className = '' }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const inView = useInView(ref, { margin: '200px 0px' })
  const baseX = useMotionValue(0)
  const { scrollY } = useScroll()
  const scrollVelocity = useVelocity(scrollY)
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 })
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 4.5], { clamp: false })
  const x = useTransform(baseX, (value) => `${wrap(-50, 0, value)}%`)
  const direction = useRef(1)

  useAnimationFrame((_, delta) => {
    if (reduce || !inView) return
    let moveBy = direction.current * baseVelocity * (delta / 1000)
    const factor = velocityFactor.get()
    if (factor < 0) direction.current = -1
    else if (factor > 0) direction.current = 1
    moveBy += direction.current * moveBy * factor
    baseX.set(baseX.get() + moveBy)
  })

  const palette =
    tone === 'ember'
      ? 'bg-ember text-obsidian border-black/20'
      : tone === 'light'
        ? 'bg-white text-ink border-black/10'
        : 'bg-obsidian text-white border-white/10'
  const run = [...items, ...items]

  return (
    <div ref={ref} aria-hidden="true" className={`relative overflow-hidden border-y py-4 md:py-5 ${palette} ${className}`}>
      <motion.div className="flex w-max whitespace-nowrap will-change-transform" style={{ x: reduce ? '0%' : x }}>
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {run.map((item, index) => (
              <span key={`${copy}-${index}`} className="flex items-center font-display text-3xl font-extrabold uppercase tracking-tight md:text-5xl">
                <span className="px-6 md:px-9">{item}</span>
                <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 opacity-70 md:h-7 md:w-7" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <circle cx="12" cy="12" r="5" />
                  <path d="M12 1v6M12 17v6M1 12h6M17 12h6" />
                </svg>
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  )
}
