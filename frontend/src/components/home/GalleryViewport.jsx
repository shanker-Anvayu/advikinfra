import { useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { EASE_IN_OUT } from '../motion/hooks'

const pad = (n) => String(n).padStart(2, '0')
const WIPE = 0.85

// Curtain wipe that travels in the direction of navigation.
const curtain = {
  enter: (direction) => ({ clipPath: direction > 0 ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)' }),
  center: { clipPath: 'inset(0% 0% 0% 0%)' },
}

/**
 * 16:9 viewport with a curtain wipe and slow Ken Burns drift between site photographs, a filmstrip
 * selector below, and arrow-key / button navigation.
 */
export default function GalleryViewport({ photos, caption }) {
  const reduce = useReducedMotion()
  const [[index, direction], setState] = useState([0, 1])
  const photo = photos[index]

  const go = (next, dir) => setState([(next + photos.length) % photos.length, dir])
  const step = (dir) => go(index + dir, dir)

  const handleKey = (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      step(1)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      step(-1)
    }
  }

  return (
    <div role="region" aria-roledescription="carousel" aria-label="Project gallery" onKeyDown={handleKey}>
      {/* Stage */}
      <div
        tabIndex={0}
        className="group relative aspect-[4/3] overflow-hidden rounded-[1.75rem] outline-none ring-ember/60 focus-visible:ring-2 sm:aspect-video"
        style={{ backgroundColor: '#050505' }}
      >
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={photo.src}
            custom={direction}
            className="absolute inset-0"
            variants={reduce ? undefined : curtain}
            initial={reduce ? { opacity: 0 } : 'enter'}
            animate={reduce ? { opacity: 1 } : 'center'}
            exit={{ opacity: 1, transition: { duration: WIPE } }}
            transition={{ duration: reduce ? 0.2 : WIPE, ease: EASE_IN_OUT }}
          >
            <motion.img
              src={photo.src}
              alt={photo.alt}
              className="h-full w-full object-cover"
              initial={reduce ? false : { scale: 1.12 }}
              animate={reduce ? undefined : { scale: 1 }}
              transition={{ duration: 9, ease: 'linear' }}
              decoding="async"
            />
          </motion.div>
        </AnimatePresence>

        {/* Frame chrome */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-4 border border-white/15 md:inset-6">
          {['left-0 top-0 border-l-2 border-t-2', 'right-0 top-0 border-r-2 border-t-2', 'bottom-0 left-0 border-b-2 border-l-2', 'bottom-0 right-0 border-b-2 border-r-2'].map((corner) => (
            <span key={corner} className={`absolute h-5 w-5 border-ember ${corner}`} />
          ))}
        </div>

        <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4 md:inset-x-10 md:bottom-10">
          <div aria-live="polite" className="min-w-0">
            <div className="font-mono text-xs tracking-[0.2em] text-white/70">
              <span className="text-ember">{pad(index + 1)}</span> / {pad(photos.length)}
            </div>
            <p className="mt-2 max-w-xl truncate text-sm font-medium text-white md:text-base">{photo.alt}</p>
          </div>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              aria-label="Previous photo"
              onClick={() => step(-1)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-black/40 text-white backdrop-blur-sm transition hover:border-ember hover:bg-ember active:scale-95"
            >
              <ArrowLeft size={18} />
            </button>
            <button
              type="button"
              aria-label="Next photo"
              onClick={() => step(1)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-black/40 text-white backdrop-blur-sm transition hover:border-ember hover:bg-ember active:scale-95"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
        {caption && (
          <span aria-hidden="true" className="absolute right-6 top-6 hidden font-mono text-[11px] tracking-[0.2em] text-white/70 md:right-10 md:top-10 md:block">
            {caption}
          </span>
        )}
      </div>

      {/* Filmstrip */}
      <div className="-mx-4 mt-4 flex gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-6 sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden">
        {photos.map((item, i) => {
          const active = i === index
          return (
            <button
              key={item.src}
              type="button"
              aria-label={item.alt}
              aria-current={active ? 'true' : undefined}
              onClick={() => go(i, i >= index ? 1 : -1)}
              className="group relative h-20 w-32 shrink-0 overflow-hidden rounded-xl sm:h-auto sm:w-auto sm:aspect-video"
              style={{ backgroundColor: '#050505' }}
            >
              <img
                src={item.src}
                alt=""
                className={`h-full w-full object-cover transition duration-500 ${active ? 'opacity-100' : 'opacity-50 grayscale group-hover:opacity-90 group-hover:grayscale-0'}`}
                loading="lazy"
                decoding="async"
              />
              <span className="absolute left-2 top-1.5 font-mono text-[10px] tracking-[0.15em] text-white">{pad(i + 1)}</span>
              {active && (
                <motion.span
                  layoutId="filmstrip-active"
                  className="absolute inset-0 rounded-xl border-2 border-ember"
                  transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                />
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
