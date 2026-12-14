import { motion, useReducedMotion } from 'motion/react'
import { EASE_IN_OUT, EASE_OUT, useEnterDelay } from './hooks'

const tags = {
  div: motion.div,
  section: motion.section,
  article: motion.article,
  li: motion.li,
  ul: motion.ul,
  p: motion.p,
  span: motion.span,
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
}

const VIEWPORT = { once: true, amount: 0.2, margin: '0px 0px -8% 0px' }

/** Single element fade-up when it enters the viewport. */
export function Reveal({ as = 'div', children, delay = 0, y = 16, x = 0, duration = 0.6, ...rest }) {
  const reduce = useReducedMotion()
  const Tag = tags[as] || motion.div
  return (
    <Tag
      initial={reduce ? false : { opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={VIEWPORT}
      transition={{ duration, delay, ease: EASE_OUT }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

/** Parent that staggers its <StaggerItem> children in once it scrolls into view. */
export function Stagger({ as = 'div', children, stagger = 0.06, delay = 0, amount = 0.15, ...rest }) {
  const reduce = useReducedMotion()
  const Tag = tags[as] || motion.div
  return (
    <Tag
      initial={reduce ? false : 'hidden'}
      whileInView="show"
      viewport={{ ...VIEWPORT, amount }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

export function StaggerItem({ as = 'div', children, y = 16, x = 0, scale = 1, duration = 0.6, ...rest }) {
  const Tag = tags[as] || motion.div
  return (
    <Tag
      variants={{
        hidden: { opacity: 0, y, x, scale },
        show: { opacity: 1, y: 0, x: 0, scale: 1, transition: { duration, ease: EASE_OUT } },
      }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

/**
 * Blueprint-style clip-path wipe for image frames: a thin leading strip is visible, then the frame opens.
 * The strip matters — IntersectionObserver treats a fully clipped element as never intersecting.
 */
export function ClipReveal({ children, delay = 0, direction = 'down', duration = 0.9, ...rest }) {
  const reduce = useReducedMotion()
  const hidden = direction === 'right' ? 'inset(0% 97% 0% 0%)' : 'inset(0% 0% 97% 0%)'
  return (
    <motion.div
      initial={reduce ? false : { clipPath: hidden }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, amount: 0, margin: '0px 0px -12% 0px' }}
      transition={{ duration, delay, ease: EASE_IN_OUT }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

/** Image that settles from a slight zoom while its ClipReveal frame opens. Not for images with CSS hover-zoom. */
export function SettleImage({ delay = 0, ...rest }) {
  const reduce = useReducedMotion()
  return (
    <motion.img
      initial={reduce ? false : { scale: 1.14 }}
      whileInView={{ scale: 1 }}
      viewport={VIEWPORT}
      transition={{ duration: 1.4, delay, ease: EASE_OUT }}
      {...rest}
    />
  )
}

/** One line of masked display type: slides up from behind an overflow mask on mount. */
export function MaskLine({ children, delay = 0, className = '', innerClassName = '' }) {
  const reduce = useReducedMotion()
  const enterDelay = useEnterDelay()
  return (
    <span className={`block overflow-hidden pb-[0.12em] -mb-[0.12em] ${className}`}>
      <motion.span
        className={`block ${innerClassName}`}
        initial={reduce ? false : { y: '110%' }}
        animate={{ y: '0%' }}
        transition={{ duration: 0.9, delay: enterDelay + delay, ease: EASE_OUT }}
      >
        {children}
      </motion.span>
    </span>
  )
}

/** Letter-by-letter masked reveal for short non-numeric stat values (e.g. "MSME"). */
export function LetterMask({ text, className = '' }) {
  const reduce = useReducedMotion()
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <motion.span
        aria-hidden="true"
        className="inline-flex"
        initial={reduce ? false : 'hidden'}
        whileInView="show"
        viewport={VIEWPORT}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.045 } } }}
      >
        {Array.from(text).map((char, index) => (
          <span key={`${char}-${index}`} className="inline-block overflow-hidden pb-[0.1em] -mb-[0.1em]">
            <motion.span
              className="inline-block whitespace-pre"
              variants={{ hidden: { y: '105%' }, show: { y: '0%', transition: { duration: 0.6, ease: EASE_OUT } } }}
            >
              {char}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </span>
  )
}

/** Circle-check icon whose strokes draw on when scrolled into view (same geometry as lucide CheckCircle2). */
export function DrawCheck({ size = 20, className = '', delay = 0 }) {
  const reduce = useReducedMotion()
  const initial = reduce ? false : { pathLength: 0, opacity: 0 }
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <motion.circle
        cx="12"
        cy="12"
        r="10"
        initial={initial}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay, ease: EASE_OUT }}
      />
      <motion.path
        d="m9 12 2 2 4-4"
        initial={initial}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.35, delay: delay + 0.45, ease: EASE_OUT }}
      />
    </svg>
  )
}
