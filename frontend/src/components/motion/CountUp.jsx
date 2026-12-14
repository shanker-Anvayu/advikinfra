import { useEffect, useRef } from 'react'
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from 'motion/react'
import { EASE_OUT } from './hooks'

/**
 * Counts the first integer inside `value` up from `from` once in view, keeping any prefix/suffix
 * ("15+", "99%", "Qty 4"). The final string is always exposed to assistive tech unchanged.
 */
export default function CountUp({ value, from = 0, duration = 1.4, className = '' }) {
  const text = String(value)
  const match = text.match(/^(\D*)(\d+)(.*)$/)
  const prefix = match ? match[1] : ''
  const target = match ? Number(match[2]) : 0
  const suffix = match ? match[3] : ''
  const hasNumber = Boolean(match)

  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduce = useReducedMotion()
  const count = useMotionValue(from)
  const display = useTransform(count, (latest) => `${prefix}${Math.round(latest)}${suffix}`)

  useEffect(() => {
    if (!hasNumber) return undefined
    if (reduce) {
      count.set(target)
      return undefined
    }
    if (!inView) return undefined
    const controls = animate(count, target, { duration, ease: EASE_OUT })
    return () => controls.stop()
  }, [count, duration, hasNumber, inView, reduce, target])

  if (!hasNumber) return <span className={className}>{text}</span>

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <motion.span aria-hidden="true" className="inline-block tabular-nums" style={{ minWidth: `${text.length}ch` }}>
        {display}
      </motion.span>
    </span>
  )
}
