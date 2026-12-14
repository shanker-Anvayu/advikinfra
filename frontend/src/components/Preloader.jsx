import { useEffect, useState } from 'react'
import { animate, motion, useMotionValue, useTransform } from 'motion/react'
import advikInfraLogo from '../assets/advik-infra-logo.png'
import { EASE_IN_OUT, EASE_OUT } from './motion/hooks'
import { PRELOADER_DRAW, PRELOADER_SPLIT } from './motion/preloaderState'

const DRAW = PRELOADER_DRAW
const SPLIT = PRELOADER_SPLIT
const FRAME_DRAW = 0.55 // laser lines finish by ~0.7s
const LOGO_IN = 0.4 // logo plate starts to reveal
const SWEEP_START = 0.6
const SWEEP = DRAW - SWEEP_START // copper sweep ends as the split begins

const frameLines = [
  'M 8 30 L 8 8 L 30 8',
  'M 292 8 L 312 8 L 312 30',
  'M 312 70 L 312 92 L 292 92',
  'M 30 92 L 8 92 L 8 70',
  'M -60 50 L 0 50',
  'M 320 50 L 380 50',
  'M 160 -40 L 160 0',
  'M 160 100 L 160 140',
]

function Half({ side, children }) {
  return (
    <motion.div
      className={`absolute inset-x-0 overflow-hidden bg-obsidian ${side === 'top' ? 'top-0 h-1/2' : 'bottom-0 h-1/2'}`}
      initial={{ y: '0%' }}
      animate={{ y: side === 'top' ? '-100%' : '100%' }}
      transition={{ duration: SPLIT, delay: DRAW, ease: EASE_IN_OUT }}
    >
      <div className={`absolute inset-x-0 h-[100dvh] bg-blueprint bg-[size:48px_48px] ${side === 'top' ? 'top-0' : 'bottom-0'}`} />
      {children}
    </motion.div>
  )
}

export default function Preloader({ onDone }) {
  const [gone, setGone] = useState(false)
  const progress = useMotionValue(0)
  const counter = useTransform(progress, (value) => `${String(Math.round(value)).padStart(3, '0')}%`)

  useEffect(() => {
    const controls = animate(progress, 100, { duration: DRAW, ease: EASE_OUT })
    const timer = window.setTimeout(() => {
      setGone(true)
      onDone?.()
    }, (DRAW + SPLIT) * 1000)
    return () => {
      controls.stop()
      window.clearTimeout(timer)
    }
  }, [onDone, progress])

  if (gone) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-[100]" aria-hidden="true">
      <Half side="top" />
      <Half side="bottom" />

      {/* Crosshair, logo plate and counter sit above both halves and fade as the curtain parts. */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.16, delay: DRAW - 0.04 }}
      >
        <div className="absolute inset-x-0 top-1/2 h-px bg-white/10" />
        <div className="absolute inset-y-0 left-1/2 w-px bg-white/10" />

        <div className="relative w-[min(78vw,320px)]">
          <svg viewBox="0 0 320 100" className="absolute inset-0 h-full w-full overflow-visible" fill="none">
            {frameLines.map((d, index) => (
              <motion.path
                key={d}
                d={d}
                stroke="#EA580C"
                strokeWidth="1.5"
                strokeLinecap="square"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: FRAME_DRAW, delay: index * 0.02, ease: EASE_OUT }}
              />
            ))}
          </svg>
          <motion.div
            className="relative mx-auto my-[7%] w-[84%] rounded-md bg-white px-[6%] py-[5%]"
            initial={{ opacity: 0, scale: 0.96, clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
            transition={{ duration: 0.5, delay: LOGO_IN, ease: EASE_OUT }}
          >
            <div className="relative">
            <img src={advikInfraLogo} alt="" className="relative h-auto w-full" />
            {/* Molten copper sweep, masked to the logo's own pixels (same box as the image). */}
            <motion.div
              className="absolute inset-0"
              style={{
                WebkitMaskImage: `url(${advikInfraLogo})`,
                maskImage: `url(${advikInfraLogo})`,
                WebkitMaskSize: '100% 100%',
                maskSize: '100% 100%',
              }}
            >
              <motion.div
                className="h-full w-1/3 bg-[linear-gradient(90deg,transparent,rgba(255,170,90,0.95),#EA580C,transparent)]"
                initial={{ x: '-120%' }}
                animate={{ x: '320%' }}
                transition={{ duration: SWEEP, delay: SWEEP_START, ease: 'easeInOut' }}
              />
            </motion.div>
            </div>
          </motion.div>
        </div>

        <motion.div className="absolute bottom-[max(2rem,env(safe-area-inset-bottom))] left-6 font-mono text-[11px] tracking-[0.3em] text-white/45">
          ADHVIK / LOADING
        </motion.div>
        <motion.div className="absolute bottom-[max(2rem,env(safe-area-inset-bottom))] right-6 font-mono text-2xl tabular-nums text-ember">
          {counter}
        </motion.div>
      </motion.div>
    </div>
  )
}
