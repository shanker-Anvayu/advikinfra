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

// Architectural elevation of a plant site, drawn as CAD linework.
const ELEVATION = [
  // ground line and dimension baseline
  'M0 200H1200',
  'M40 214H520M40 208v12M280 208v12M520 208v12',
  // boiler house with window grid
  'M80 200V92H280V200M80 120H280M80 148H280M80 176H280M120 92V200M160 92V200M200 92V200M240 92V200',
  // chimney with bands
  'M318 200L328 22H352L362 200M324 70H356M321 120H359M319 160H361',
  // conveyor gallery and transfer tower
  'M280 132L560 64M300 140L560 78M560 50H620V200H560ZM560 90H620M560 130H620',
  // gantry crane
  'M680 200V60M760 200V60M672 60H900M900 60V76M890 76H910M900 76V150M680 60L760 110M760 60L680 110',
  // transmission tower lattice
  'M980 200L1020 30L1060 200M990 160H1050M1000 118H1040M1010 76H1030M990 160L1040 118M1050 160L1000 118M1000 118L1030 76M1040 118L1010 76M996 60H1044M1004 44H1036',
  // conductor sag to the frame
  'M1044 60Q1120 96 1200 70',
  // grid axis bubbles
  'M80 214v-6M280 214v-6',
]

function Elevation({ draw, reduce }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 1200 230" preserveAspectRatio="xMidYMax meet" className="block h-auto w-full">
      <g fill="none" stroke="rgba(226,232,240,0.45)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        {ELEVATION.map((d, index) => (
          <ElevationPath key={d} d={d} draw={draw} index={index} reduce={reduce} />
        ))}
      </g>
      {[['A', 80], ['B', 280], ['C', 560], ['D', 760], ['E', 1020]].map(([label, x]) => (
        <g key={label} fill="none" stroke="#EA580C" strokeWidth="1.2">
          <circle cx={x} cy={222} r="7" fill="#05070B" />
          <text x={x} y={225.5} textAnchor="middle" fill="#EA580C" stroke="none" fontFamily="JetBrains Mono, monospace" fontSize="9">
            {label}
          </text>
        </g>
      ))}
    </svg>
  )
}

function ElevationPath({ d, draw, index, reduce }) {
  const start = (index / ELEVATION.length) * 0.55
  const pathLength = useTransform(draw, [start, start + 0.45], [0, 1], { clamp: true })
  const accent = index === 3 || index === 6
  return (
    <motion.path
      d={d}
      stroke={accent ? '#EA580C' : undefined}
      strokeOpacity={accent ? 0.85 : undefined}
      style={reduce ? undefined : { pathLength }}
    />
  )
}

const cell = 'border-white/10 p-6 md:p-8'

export default function Footer() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const reveal = useFooterReveal(ref)
  const draw = useSpring(reveal, { stiffness: 70, damping: 20, restDelta: 0.001 })
  const beam = useTransform(draw, [0, 0.6], [0, 1], { clamp: true })

  return (
    <footer ref={ref} className="sticky bottom-0 z-0 overflow-hidden bg-obsidian text-slate-200">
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

      <div className="section-shell relative pt-14 md:pt-20">
        {/* Engineering title block */}
        <div className="grid border border-white/15 md:grid-cols-12">
          <div className={`${cell} flex flex-col justify-between gap-8 border-b md:col-span-5 md:border-b-0 md:border-r`}>
            <img src={advikInfraLogo} alt="Adhvik Infra Projects Pvt Ltd" className="logo-on-dark h-10 w-auto max-w-[220px] object-contain object-left" loading="lazy" decoding="async" />
            <p className="max-w-sm font-display text-3xl font-bold uppercase leading-[0.95] tracking-tight text-white md:text-4xl">
              Building Reliability Through Quality & Performance
            </p>
          </div>

          <div className={`${cell} border-b md:col-span-4 md:border-b-0 md:border-r`}>
            <h3 className="eyebrow mb-5 text-ember">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li><a href="tel:+919866666120" className="inline-flex items-center gap-2 hover:text-white"><Phone size={16} className="text-ember" /> <span className="link-underline">+91 98666 66120</span></a></li>
              <li><a href="tel:+919742345555" className="inline-flex items-center gap-2 hover:text-white"><Phone size={16} className="text-ember" /> <span className="link-underline">+91 97423 45555</span></a></li>
              <li><a href="mailto:advikinfra68@gmail.com" className="inline-flex items-center gap-2 break-all hover:text-white"><Mail size={16} className="shrink-0 text-ember" /> <span className="link-underline">advikinfra68@gmail.com</span></a></li>
              <li><a href="mailto:projectsadvik@gmail.com" className="inline-flex items-center gap-2 break-all hover:text-white"><Mail size={16} className="shrink-0 text-ember" /> <span className="link-underline">projectsadvik@gmail.com</span></a></li>
            </ul>
          </div>

          <div className={`${cell} flex items-center justify-center md:col-span-3`}>
            <MagneticReticle />
          </div>

          <div className={`${cell} border-t md:col-span-5 md:border-r`}>
            <h3 className="eyebrow mb-5 text-ember">Navigation</h3>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
              <li><Link to="/" className="link-underline hover:text-white">Home</Link></li>
              <li><Link to="/about" className="link-underline hover:text-white">About</Link></li>
              <li><Link to="/services" className="link-underline hover:text-white">Services</Link></li>
              <li><Link to="/projects" className="link-underline hover:text-white">Projects</Link></li>
              <li><Link to="/infrastructure" className="link-underline hover:text-white">Infrastructure</Link></li>
              <li><Link to="/contact" className="link-underline hover:text-white">Contact</Link></li>
            </ul>
          </div>

          <div className={`${cell} border-t md:col-span-7`}>
            <h3 className="eyebrow mb-5 text-ember">Registered Office</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-1 shrink-0 text-ember" />
                <span className="leading-7">{companyProfile.registeredOffice}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 md:mt-14">
          <Elevation draw={draw} reduce={reduce} />
        </div>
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
