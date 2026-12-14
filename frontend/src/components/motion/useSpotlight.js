import { useMotionTemplate, useMotionValue } from 'motion/react'

/**
 * Cursor-following copper spotlight. Wrap a card or row: moving a fine pointer across it reveals a
 * bright 1px hairline border and CAD grid ticks under a radial mask. Purely decorative layers.
 */
export function useSpotlight(size = 260) {
  const x = useMotionValue(-1000)
  const y = useMotionValue(-1000)
  const mask = useMotionTemplate`radial-gradient(${size}px circle at ${x}px ${y}px, #000 0%, rgba(0,0,0,0.6) 35%, transparent 75%)`
  const glow = useMotionTemplate`radial-gradient(${size * 1.6}px circle at ${x}px ${y}px, rgba(234,88,12,0.14), transparent 65%)`
  const onPointerMove = (event) => {
    if (event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    x.set(event.clientX - rect.left)
    y.set(event.clientY - rect.top)
  }
  const onPointerLeave = () => {
    x.set(-1000)
    y.set(-1000)
  }
  return { mask, glow, handlers: { onPointerMove, onPointerLeave } }
}
