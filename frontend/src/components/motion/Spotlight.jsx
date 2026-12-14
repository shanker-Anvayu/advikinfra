import { motion, useReducedMotion } from 'motion/react'

/** Spotlight layers for a relative element wired with the handlers from useSpotlight(). */
export default function SpotlightLayers({ spotlight, radius = 'rounded-3xl', ticks = true, tone = 'dark' }) {
  const reduce = useReducedMotion()
  if (reduce) return null
  const tickColor = tone === 'dark' ? 'rgba(253,186,116,0.55)' : 'rgba(234,88,12,0.45)'
  return (
    <>
      <motion.div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${radius}`} style={{ background: spotlight.glow }} />
      <motion.div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${radius}`}
        style={{ WebkitMaskImage: spotlight.mask, maskImage: spotlight.mask }}
      >
        <div className={`absolute inset-0 border border-ember ${radius}`} />
        {ticks && (
          <div
            className={`absolute inset-0 ${radius}`}
            style={{
              backgroundImage: `linear-gradient(${tickColor} 1px, transparent 1px), linear-gradient(90deg, ${tickColor} 1px, transparent 1px)`,
              backgroundSize: '24px 24px',
              opacity: 0.55,
            }}
          />
        )}
      </motion.div>
    </>
  )
}
