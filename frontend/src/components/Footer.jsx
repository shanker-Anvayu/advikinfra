import { Link } from 'react-router-dom'
import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { companyProfile } from '../data/siteContent'
import advikInfraLogo from '../assets/advik-infra-logo.png'

function MagneticTopButton() {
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
      className="group relative flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition-colors hover:border-ember hover:bg-ember sm:h-24 sm:w-24"
    >
      <ArrowUp size={26} className="transition-transform duration-300 group-hover:-translate-y-1" />
    </motion.button>
  )
}

export default function Footer() {
  return (
    <footer className="sticky bottom-0 z-0 overflow-hidden bg-obsidian text-[#F8F7F4]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-blueprint bg-[size:56px_56px] opacity-60" />

      <div className="section-shell relative pt-16 md:pt-20">
        <div className="flex flex-col gap-8 border-b border-white/10 pb-12 md:flex-row md:items-end md:justify-between">
          <div className="space-y-5">
            <div className="inline-block rounded-md bg-white p-3">
              <img src={advikInfraLogo} alt="Adhvik Infra Projects Pvt Ltd" className="h-10 w-auto max-w-[220px] object-contain" loading="lazy" decoding="async" />
            </div>
            <p className="max-w-xs font-display text-3xl font-bold uppercase leading-[0.95] tracking-tight text-white md:text-4xl">
              Building Reliability Through Quality & Performance
            </p>
          </div>
          <MagneticTopButton />
        </div>

        <div className="grid gap-10 py-12 md:grid-cols-3">
          <div>
            <h3 className="eyebrow mb-5 text-ember">Navigation</h3>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm text-slate-300">
              <li><Link to="/" className="link-underline hover:text-white">Home</Link></li>
              <li><Link to="/about" className="link-underline hover:text-white">About</Link></li>
              <li><Link to="/services" className="link-underline hover:text-white">Services</Link></li>
              <li><Link to="/projects" className="link-underline hover:text-white">Projects</Link></li>
              <li><Link to="/infrastructure" className="link-underline hover:text-white">Infrastructure</Link></li>
              <li><Link to="/contact" className="link-underline hover:text-white">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="eyebrow mb-5 text-ember">Contact</h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li><a href="tel:+919866666120" className="inline-flex items-center gap-2 hover:text-white"><Phone size={16} className="text-ember" /> <span className="link-underline">+91 98666 66120</span></a></li>
              <li><a href="tel:+919742345555" className="inline-flex items-center gap-2 hover:text-white"><Phone size={16} className="text-ember" /> <span className="link-underline">+91 97423 45555</span></a></li>
              <li><a href="mailto:advikinfra68@gmail.com" className="inline-flex items-center gap-2 break-all hover:text-white"><Mail size={16} className="shrink-0 text-ember" /> <span className="link-underline">advikinfra68@gmail.com</span></a></li>
              <li><a href="mailto:projectsadvik@gmail.com" className="inline-flex items-center gap-2 break-all hover:text-white"><Mail size={16} className="shrink-0 text-ember" /> <span className="link-underline">projectsadvik@gmail.com</span></a></li>
            </ul>
          </div>

          <div>
            <h3 className="eyebrow mb-5 text-ember">Registered Office</h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-1 shrink-0 text-ember" />
                <span className="leading-7">{companyProfile.registeredOffice}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none relative select-none whitespace-nowrap text-center font-display text-[19vw] font-extrabold uppercase leading-[0.8] tracking-[-0.04em] text-transparent [-webkit-text-stroke:1px_rgba(234,88,12,0.45)]"
      >
        ADHVIK INFRA
      </div>

      <div className="relative border-t border-white/10">
        <div className="section-shell flex flex-col gap-2 py-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] font-mono text-xs text-slate-400 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Adhvik Infra Projects Pvt Ltd. All rights reserved.</p>
          <p>Established {companyProfile.established}</p>
        </div>
      </div>
    </footer>
  )
}
