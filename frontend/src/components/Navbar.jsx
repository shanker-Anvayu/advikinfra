import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'motion/react'
import { navItems } from '../data/siteContent'
import advikInfraLogo from '../assets/advik-infra-logo.png'
import { EASE_OUT } from './motion/hooks'

function ScrollProgress() {
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const smooth = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 })
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-ember"
      style={{ scaleX: reduce ? scrollYProgress : smooth }}
    />
  )
}

const isItemActive = (pathname, path) => (path === '/' ? pathname === '/' : pathname === path || pathname.startsWith(`${path}/`))

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()
  const [prevPath, setPrevPath] = useState(location.pathname)

  // Close the mobile drawer whenever the route changes.
  if (location.pathname !== prevPath) {
    setPrevPath(location.pathname)
    setIsOpen(false)
  }

  // Lock both <html> and <body> while the mobile drawer is open.
  useEffect(() => {
    if (!isOpen) return undefined
    const { documentElement, body } = document
    const previous = [documentElement.style.overflow, body.style.overflow]
    documentElement.style.overflow = 'hidden'
    body.style.overflow = 'hidden'
    return () => {
      documentElement.style.overflow = previous[0]
      body.style.overflow = previous[1]
    }
  }, [isOpen])

  return (
    <>
      <ScrollProgress />
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
        <div className="pointer-events-auto mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full border border-white/15 bg-black/85 p-1.5 pl-1.5 shadow-[0_18px_50px_rgba(0,0,0,0.35)] backdrop-blur-md">
          <Link
            to="/"
            className="group flex shrink-0 items-center rounded-full border border-white/10 bg-white/[0.06] px-3.5 py-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-colors hover:border-ember/40 sm:px-4"
            aria-label="Adhvik Infra Projects home"
          >
            <img src={advikInfraLogo} alt="Adhvik Infra Projects Pvt Ltd" className="logo-on-dark h-7 w-auto max-w-[150px] object-contain sm:h-8 sm:max-w-[170px]" />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const active = isItemActive(location.pathname, item.path)
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${active ? 'text-black' : 'text-white/70 hover:text-white'}`}
                >
                  {active && (
                    <motion.span
                      layoutId="dock-active-pill"
                      className="absolute inset-0 rounded-full bg-white"
                      transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                    />
                  )}
                  <span className="relative">{item.label}</span>
                </NavLink>
              )
            })}
          </nav>

          <div className="flex items-center gap-1.5">
            <Link
              to="/contact"
              className="group hidden items-center gap-1.5 rounded-full bg-ember px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#c2410c] active:scale-[0.97] sm:inline-flex"
            >
              Get in Touch
              <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <button
              type="button"
              aria-label="Toggle menu"
              aria-expanded={isOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white lg:hidden"
              onClick={() => setIsOpen((open) => !open)}
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              key="mobile-drawer"
              className="pointer-events-auto mx-auto mt-2 max-w-6xl overflow-hidden rounded-3xl border border-white/15 bg-black/95 lg:hidden"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.28, ease: EASE_OUT }}
            >
              <div className="flex max-h-[calc(100dvh-96px)] flex-col gap-1 overflow-y-auto p-3">
                {navItems.map((item, index) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                      `flex items-center justify-between rounded-2xl px-4 py-3.5 text-base font-medium ${isActive ? 'bg-white text-black' : 'text-white/80 hover:bg-white/10'}`
                    }
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                    <span className="font-mono text-[11px] opacity-50">0{index + 1}</span>
                  </NavLink>
                ))}
                <Link
                  to="/contact"
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-2xl bg-ember px-4 py-3.5 text-sm font-semibold text-white"
                  onClick={() => setIsOpen(false)}
                >
                  Get in Touch <ArrowUpRight size={16} />
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  )
}
