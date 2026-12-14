import { useCallback, useLayoutEffect, useState } from 'react'
import { useLocation, useNavigationType, useOutlet } from 'react-router-dom'
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'motion/react'
import Navbar from './Navbar'
import Footer from './Footer'
import Preloader from './Preloader'
import { PRELOADER_DRAW, shouldRunPreloader } from './motion/preloaderState'
import { EASE_IN_OUT, EASE_OUT, EnterDelayContext } from './motion/hooks'

const WIPE_DURATION = 0.75
const CONTENT_DELAY = 0.32
const scrollPositions = new Map()

/** Keeps rendering the route it mounted with, so the exiting page doesn't swap to the next route mid-fade. */
function FrozenOutlet() {
  const outlet = useOutlet()
  const [frozen] = useState(outlet)
  return frozen
}

function PageFrame({ wipe, restoreY, introDelay }) {
  useLayoutEffect(() => {
    window.scrollTo({ top: restoreY, left: 0, behavior: 'instant' })
  }, [restoreY])

  return (
    <EnterDelayContext.Provider value={wipe ? CONTENT_DELAY : introDelay}>
      {wipe && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-40 bg-ember"
          initial={{ clipPath: 'inset(0% 100% 0% 0%)' }}
          animate={{ clipPath: ['inset(0% 100% 0% 0%)', 'inset(0% 0% 0% 0%)', 'inset(0% 0% 0% 100%)'] }}
          transition={{ duration: WIPE_DURATION, times: [0, 0.42, 1], ease: EASE_IN_OUT }}
        >
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.14)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.14)_1px,transparent_1px)] bg-[size:36px_36px]" />
        </motion.div>
      )}
      <motion.div
        initial={wipe ? { opacity: 0, y: 12 } : false}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, transition: { duration: 0.18, ease: 'easeOut' } }}
        transition={{ duration: 0.45, delay: wipe ? CONTENT_DELAY : 0, ease: EASE_OUT }}
      >
        <FrozenOutlet />
      </motion.div>
    </EnterDelayContext.Provider>
  )
}

export default function Layout() {
  const location = useLocation()
  const navigationType = useNavigationType()
  const reduce = useReducedMotion()
  const [navCount, setNavCount] = useState(0)
  const [prevPath, setPrevPath] = useState(location.pathname)
  const [showPreloader, setShowPreloader] = useState(shouldRunPreloader)
  const [introDelay] = useState(() => (showPreloader ? PRELOADER_DRAW : 0))
  const hidePreloader = useCallback(() => setShowPreloader(false), [])

  if (location.pathname !== prevPath) {
    setPrevPath(location.pathname)
    setNavCount((count) => count + 1)
  }

  // Remember where each history entry was scrolled to, so back/forward can return there.
  useLayoutEffect(() => {
    const key = location.key
    return () => {
      scrollPositions.set(key, window.scrollY)
    }
  }, [location.key])

  const restoreY = navigationType === 'POP' ? scrollPositions.get(location.key) ?? 0 : 0
  const wipe = navCount > 0 && !reduce

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-obsidian text-charcoal" style={{ backgroundColor: '#05070B' }}>
        {showPreloader && <Preloader onDone={hidePreloader} />}
        <Navbar />
        {/* Content panel lifts away at the end of the page to unveil the sticky footer curtain beneath it. */}
        <main className="relative z-10 min-h-screen rounded-b-[2rem] bg-concrete shadow-[0_40px_80px_rgba(0,0,0,0.45)] [overflow:clip] md:rounded-b-[3rem]">
          <AnimatePresence mode="wait">
            <PageFrame key={location.pathname} wipe={wipe} restoreY={restoreY} introDelay={navCount === 0 ? introDelay : 0} />
          </AnimatePresence>
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}
