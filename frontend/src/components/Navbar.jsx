import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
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
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-sand"
      style={{ scaleX: reduce ? scrollYProgress : smooth }}
    />
  )
}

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
    <header className="sticky top-0 z-50 border-b border-[#D6D3CE]/80 bg-[#F8F7F4]/95 lg:bg-[#F8F7F4]/90 lg:backdrop-blur-xl">
      <div className="section-shell flex items-center justify-between gap-4 py-3.5">
        <Link to="/" className="flex items-center" aria-label="Adhvik Infra Projects home">
          <img
            src={advikInfraLogo}
            alt="Adhvik Infra Projects Pvt Ltd"
            className="h-11 w-auto max-w-[210px] object-contain sm:h-12 lg:h-14"
          />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `relative py-1 text-sm font-medium transition-colors ${
                  isActive || (location.pathname === '/' && item.path === '/')
                    ? 'text-sand'
                    : 'text-[#252525] hover:text-sand'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {(isActive || (location.pathname === '/' && item.path === '/')) && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full bg-sand"
                      transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link
            to="/contact"
            className="inline-flex items-center rounded-md bg-sand px-5 py-3 text-sm font-semibold text-white transition hover:bg-copper active:scale-[0.97]"
          >
            Get in Touch
          </Link>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          className="inline-flex items-center justify-center rounded-md border border-[#D6D3CE] bg-white p-2 text-[#252525] lg:hidden"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="mobile-drawer"
            className="overflow-hidden border-t border-[#D6D3CE] bg-white lg:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: EASE_OUT }}
          >
            <div className="section-shell flex max-h-[calc(100dvh-80px)] flex-col gap-2 overflow-y-auto py-4">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `rounded-md px-3 py-2 text-sm font-medium ${
                      isActive ? 'bg-sand text-white' : 'text-[#252525] hover:bg-[#E7E5E1]'
                    }`
                  }
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </NavLink>
              ))}
              <Link
                to="/contact"
                className="mt-2 inline-flex items-center justify-center rounded-md bg-sand px-4 py-3 text-sm font-semibold text-white"
                onClick={() => setIsOpen(false)}
              >
                Get in Touch
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <ScrollProgress />
    </header>
  )
}
