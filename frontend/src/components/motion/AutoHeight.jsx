import { useLayoutEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { EASE_OUT } from './hooks'

/**
 * Animates its real height to follow its content, so filtered lists don't make the
 * sections below jump. Bleeds 16px on every side (callers offset it) so card shadows aren't clipped.
 */
export default function AutoHeight({ children, className = '' }) {
  const innerRef = useRef(null)
  const reduce = useReducedMotion()
  const [height, setHeight] = useState('auto')

  useLayoutEffect(() => {
    const node = innerRef.current
    if (!node) return undefined
    const observer = new ResizeObserver(([entry]) => setHeight(entry.borderBoxSize?.[0]?.blockSize ?? node.offsetHeight))
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <motion.div
      className={`-mx-4 overflow-hidden px-4 ${className}`}
      initial={false}
      animate={{ height }}
      transition={reduce ? { duration: 0 } : { duration: 0.45, ease: EASE_OUT }}
    >
      <div ref={innerRef} className="py-4">
        {children}
      </div>
    </motion.div>
  )
}
