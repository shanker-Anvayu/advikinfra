import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react'
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { companyProfile } from '../data/siteContent'
import advikInfraLogo from '../assets/advik-infra-logo.png'

function MagneticReticle() {
  const reduce = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 260, damping: 18 })
  const springY = useSpring(y, { stiffness: 260, damping: 18 })

  const handleMove = (event) => {
    if (reduce || event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    x.set((event.clientX - rect.left - rect.width / 2) * 0.35)
    y.set((event.clientY - rect.top - rect.height / 2) * 0.35)
  }
  const reset = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.button
      type="button"
      aria-label="Back to top"
      onPointerMove={handleMove}
      onPointerLeave={reset}
      onClick={() => window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })}
      style={{ x: springX, y: springY }}
      className="group relative flex h-20 w-20 shrink-0 items-center justify-center text-white"
    >
      {/* Reticle: ring, crosshair ticks and a slowly turning dashed orbit */}
      <svg aria-hidden="true" viewBox="0 0 80 80" className="absolute inset-0 h-full w-full">
        <circle cx="40" cy="40" r="30" fill="none" stroke="currentColor" strokeOpacity="0.25" className="transition-colors group-hover:stroke-[#EA580C] group-hover:[stroke-opacity:1]" />
        <path d="M40 2v12M40 66v12M2 40h12M66 40h12" stroke="#EA580C" strokeWidth="1.5" />
        <motion.circle
          cx="40"
          cy="40"
          r="36"
          fill="none"
          stroke="#EA580C"
          strokeOpacity="0.55"
          strokeDasharray="3 7"
          animate={reduce ? undefined : { rotate: 360 }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
          style={{ originX: '50%', originY: '50%' }}
        />
      </svg>
      <span className="relative flex h-11 w-11 items-center justify-center rounded-full bg-white/5 transition-colors group-hover:bg-ember">
        <ArrowUp size={20} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
      </span>
    </motion.button>
  )
}

/** How far the sticky footer has been uncovered (0 → 1) as the page reaches its end. */
function useFooterReveal(footerRef) {
  const { scrollY } = useScroll()
  const height = useMotionValue(480)
  useEffect(() => {
    const node = footerRef.current
    if (!node) return undefined
    const observer = new ResizeObserver(() => height.set(node.offsetHeight))
    observer.observe(node)
    return () => observer.disconnect()
  }, [footerRef, height])
  return useTransform(() => {
    const remaining = document.documentElement.scrollHeight - scrollY.get() - window.innerHeight
    return Math.min(1, Math.max(0, 1 - remaining / height.get()))
  })
}

const SILVER = '#CBD5E1'
const cell = 'border-white/15 p-6 md:p-8'

export default function Footer() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const reveal = useFooterReveal(ref)
  const beam = useSpring(useTransform(reveal, [0, 0.6], [0, 1], { clamp: true }), { stiffness: 70, damping: 20, restDelta: 0.001 })

  return (
    <footer ref={ref} className="sticky bottom-0 z-0 overflow-hidden" style={{ backgroundColor: '#05070B', color: SILVER }}>
      {/* Copper top beam */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left bg-ember shadow-[0_0_24px_2px_rgba(234,88,12,0.7)]"
        style={{ scaleX: reduce ? 1 : beam }}
      />
      {/* 1px CAD grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-70 [background-image:linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] [background-size:40px_40px]"
      />

      <div className="section-shell relative pb-14 pt-14 md:pb-20 md:pt-20">
        {/* Engineering title block */}
        <div className="grid border border-white/15 md:grid-cols-12">
          <div className={`${cell} flex flex-col justify-between gap-8 border-b md:col-span-5 md:border-b-0 md:border-r`}>
            <img src={advikInfraLogo} alt="Adhvik Infra Projects Pvt Ltd" className="logo-on-dark h-10 w-auto max-w-[220px] object-contain object-left" loading="lazy" decoding="async" />
            <p className="max-w-sm font-display text-3xl font-bold uppercase leading-[0.95] tracking-tight md:text-4xl" style={{ color: '#FFFFFF' }}>
              Building Reliability Through Quality & Performance
            </p>
          </div>

          <div className={`${cell} border-b md:col-span-4 md:border-b-0 md:border-r`}>
            <h3 className="eyebrow mb-5 text-ember">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li><a href="tel:+919866666120" className="inline-flex items-center gap-2 text-white hover:text-ember"><Phone size={16} className="text-ember" /> <span className="link-underline">+91 98666 66120</span></a></li>
              <li><a href="tel:+919742345555" className="inline-flex items-center gap-2 text-white hover:text-ember"><Phone size={16} className="text-ember" /> <span className="link-underline">+91 97423 45555</span></a></li>
              <li><a href="mailto:advikinfra68@gmail.com" className="inline-flex items-center gap-2 break-all text-white hover:text-ember"><Mail size={16} className="shrink-0 text-ember" /> <span className="link-underline">advikinfra68@gmail.com</span></a></li>
              <li><a href="mailto:projectsadvik@gmail.com" className="inline-flex items-center gap-2 break-all text-white hover:text-ember"><Mail size={16} className="shrink-0 text-ember" /> <span className="link-underline">projectsadvik@gmail.com</span></a></li>
            </ul>
          </div>

          <div className={`${cell} flex items-center justify-center md:col-span-3`}>
            <MagneticReticle />
          </div>

          <div className={`${cell} border-t md:col-span-5 md:border-r`}>
            <h3 className="eyebrow mb-5 text-ember">Navigation</h3>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
              <li><Link to="/" className="link-underline text-white hover:text-ember">Home</Link></li>
              <li><Link to="/about" className="link-underline text-white hover:text-ember">About</Link></li>
              <li><Link to="/services" className="link-underline text-white hover:text-ember">Services</Link></li>
              <li><Link to="/projects" className="link-underline text-white hover:text-ember">Projects</Link></li>
              <li><Link to="/infrastructure" className="link-underline text-white hover:text-ember">Infrastructure</Link></li>
              <li><Link to="/contact" className="link-underline text-white hover:text-ember">Contact</Link></li>
            </ul>
          </div>

          <div className={`${cell} border-t md:col-span-7`}>
            <h3 className="eyebrow mb-5 text-ember">Registered Office</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-1 shrink-0 text-ember" />
                <span className="leading-7" style={{ color: SILVER }}>{companyProfile.registeredOffice}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/15" style={{ color: SILVER }}>
        <div className="section-shell flex flex-col gap-2 py-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] font-mono text-xs md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Adhvik Infra Projects Pvt Ltd. All rights reserved.</p>
          <p>Established {companyProfile.established}</p>
        </div>
      </div>
    </footer>
  )
}
