import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, animate, motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'
import { Plus } from 'lucide-react'
import { EASE_IN_OUT, EASE_OUT } from '../motion/hooks'

const CYCLE_SECONDS = 5.5

function Panel({ service, index, photo, isActive, progress, reduce, onActivate }) {
  const pointerX = useMotionValue(0.5)
  const pointerY = useMotionValue(0.5)
  const magnetX = useSpring(useTransform(pointerX, [0, 1], [-14, 14]), { stiffness: 200, damping: 20 })
  const glow = useTransform(
    [pointerX, pointerY],
    ([x, y]) => `radial-gradient(420px circle at ${x * 100}% ${y * 100}%, rgba(234,88,12,0.12), transparent 60%)`,
  )

  const handleMove = (event) => {
    if (event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    pointerX.set((event.clientX - rect.left) / rect.width)
    pointerY.set((event.clientY - rect.top) / rect.height)
  }

  return (
    <div
      className="group relative border-t border-black/10 last:border-b"
      onPointerEnter={(event) => event.pointerType === 'mouse' && onActivate(index)}
      onPointerMove={handleMove}
      onPointerLeave={() => pointerX.set(0.5)}
    >
      {!reduce && <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: glow }} />}
      <button
        type="button"
        aria-expanded={isActive}
        onClick={() => onActivate(index)}
        className="relative grid w-full grid-cols-[auto_1fr_auto] items-center gap-4 py-6 text-left md:grid-cols-[80px_1fr_1fr_auto] md:gap-8 md:py-8"
      >
        <span className={`font-mono text-sm tracking-[0.2em] transition-colors ${isActive ? 'text-ember' : 'text-black/40'}`}>0{index + 1}</span>
        <motion.span
          className={`font-display text-3xl font-extrabold uppercase leading-none tracking-tight transition-colors md:text-5xl ${isActive ? 'text-ember' : 'text-ink'}`}
          style={reduce ? undefined : { x: magnetX }}
        >
          {service.title}
        </motion.span>
        <span className="hidden text-sm leading-6 text-slate-600 md:block">{service.short}</span>
        <span className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 ${isActive ? 'rotate-45 border-ember bg-ember text-white' : 'border-black/15 text-ink'}`}>
          <Plus size={18} />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isActive && (
          <motion.div
            key="body"
            className="overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
          >
            <div className="grid gap-6 pb-8 md:grid-cols-[80px_1fr_1fr] md:gap-8">
              <span className="hidden md:block" />
              <div>
                <p className="text-sm leading-6 text-slate-600 md:hidden">{service.short}</p>
                <ul className="mt-4 space-y-3 md:mt-0">
                  {service.bullets.map((bullet, bulletIndex) => (
                    <motion.li
                      key={bullet}
                      className="flex items-center gap-3 text-base font-medium text-ink"
                      initial={reduce ? false : { opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.12 + bulletIndex * 0.07, ease: EASE_OUT }}
                    >
                      <span className="h-px w-6 bg-ember" />
                      {bullet}
                    </motion.li>
                  ))}
                </ul>
              </div>
              {photo && (
                <motion.div
                  className="h-44 overflow-hidden rounded-2xl md:h-52"
                  initial={reduce ? false : { clipPath: 'inset(0% 100% 0% 0%)' }}
                  animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                  transition={{ duration: 0.7, delay: 0.1, ease: EASE_IN_OUT }}
                >
                  <img src={photo.src} alt={photo.alt} className="h-full w-full object-cover" loading="lazy" decoding="async" />
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {isActive && (
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] bg-black/5">
          <motion.div className="h-full origin-left bg-ember" style={{ scaleX: reduce ? 1 : progress }} />
        </div>
      )}
    </div>
  )
}

/**
 * Hover-expandable architectural rows (01–04). On desktop the active row auto-advances with a copper
 * progress bar until the pointer takes over; on touch, rows are tap-to-expand accordions.
 */
export default function CapabilityPanels({ services, photos }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const inView = useInView(ref, { amount: 0.35 })
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const progress = useMotionValue(0)

  useEffect(() => {
    if (reduce) return undefined
    if (paused || !inView) {
      progress.set(paused ? 1 : progress.get())
      return undefined
    }
    progress.set(0)
    const controls = animate(progress, 1, {
      duration: CYCLE_SECONDS,
      ease: 'linear',
      onComplete: () => setActive((current) => (current + 1) % services.length),
    })
    return () => controls.stop()
  }, [active, inView, paused, progress, reduce, services.length])

  // Any hover or tap hands control to the reader: the auto-advance pauses until the pointer leaves.
  const activate = (index) => {
    setActive(index)
    setPaused(true)
  }

  return (
    <div ref={ref} onPointerLeave={(event) => event.pointerType === 'mouse' && setPaused(false)}>
      {services.map((service, index) => (
        <Panel
          key={service.title}
          service={service}
          index={index}
          photo={photos[index]}
          isActive={active === index}
          progress={progress}
          reduce={reduce}
          onActivate={activate}
        />
      ))}
    </div>
  )
}
