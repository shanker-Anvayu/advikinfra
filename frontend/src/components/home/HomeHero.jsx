import { Link } from 'react-router-dom'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowRight, ShieldCheck } from 'lucide-react'
import { companyProfile } from '../../data/siteContent'
import { sitePhotos } from '../../data/sitePhotos'
import CountUp from '../motion/CountUp'
import { MaskLine } from '../motion/Reveal'
import { EASE_OUT, useEnterDelay, useIsDesktop } from '../motion/hooks'

function useEntrance() {
  const reduce = useReducedMotion()
  const enterDelay = useEnterDelay()
  return (delay, y = 16) => ({
    initial: reduce ? false : { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay: enterDelay + delay, ease: EASE_OUT },
  })
}

const telemetry = [
  { label: 'Execution', value: 'Road & Civil Works' },
  { label: 'Coverage', value: 'Multi-sector sites' },
  { label: 'Quality', value: 'Scheduled & safe' },
]

// Mobile: 2-col grid (Quality spans both); desktop: one row of six cells.
const telemetryCell = [
  'border-b border-r md:border-b-0',
  'border-b md:border-b-0 md:border-r',
  'col-span-2 border-b md:col-span-1 md:border-b-0 md:border-r',
]

export default function HomeHero() {
  const reduce = useReducedMotion()
  const isDesktop = useIsDesktop()
  const entrance = useEntrance()
  const { scrollY } = useScroll()
  const viewportProgress = useTransform(scrollY, (value) => Math.min(1, value / Math.max(1, window.innerHeight)))
  const imageY = useTransform(viewportProgress, [0, 1], ['0%', '18%'])
  const contentOpacity = useTransform(viewportProgress, [0, 0.85], [1, 0.15])
  const contentScale = useTransform(viewportProgress, [0, 1], [1, 0.94])
  const motionOn = isDesktop && !reduce

  return (
    <section className="relative isolate flex min-h-[100dvh] flex-col overflow-hidden bg-obsidian text-white [@media(min-width:1024px)_and_(min-height:760px)]:sticky [@media(min-width:1024px)_and_(min-height:760px)]:top-0 [@media(min-width:1024px)_and_(min-height:760px)]:h-[100dvh]" style={{ backgroundColor: '#05070B' }}>
      <motion.div className="absolute inset-0 will-change-transform" style={motionOn ? { y: imageY } : undefined}>
        <img
          src={sitePhotos.heroArch.src}
          alt={sitePhotos.heroArch.alt}
          className="h-full w-full object-cover object-[50%_40%] animate-slow-zoom"
          fetchPriority="high"
          decoding="async"
        />
      </motion.div>
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,7,11,0.7)_0%,rgba(5,7,11,0.35)_38%,rgba(5,7,11,0.92)_100%)]" />
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,7,11,0.85)_0%,rgba(5,7,11,0.15)_65%)]" />
      <div aria-hidden="true" className="absolute inset-0 bg-blueprint bg-[size:64px_64px] opacity-50" />

      <motion.div
        className="section-shell relative z-10 flex flex-1 flex-col justify-end gap-8 pb-6 pt-28 lg:pb-8"
        style={motionOn ? { opacity: contentOpacity, scale: contentScale, transformOrigin: '50% 100%' } : undefined}
      >
        <div className="max-w-4xl">
          <motion.div className="eyebrow mb-6 inline-flex items-center gap-3 rounded-full border border-white/20 bg-black/40 px-4 py-2 text-white/85" {...entrance(0)}>
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-ember shadow-[0_0_12px_#EA580C]" />
            Established {companyProfile.established} | Civil Engineering & Infrastructure
          </motion.div>
          <h1 className="display-xl text-white">
            <MaskLine delay={0.05}>Building Reliability</MaskLine>
            <MaskLine delay={0.13}>Through</MaskLine>
            <MaskLine delay={0.21} innerClassName="text-ember">
              Quality & Performance
            </MaskLine>
          </h1>
          <div className="mt-7 flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-10">
            <motion.p className="max-w-md text-base leading-7 text-white/80 md:text-lg" {...entrance(0.3)}>
              Engineering and infrastructure solutions delivered with quality, safety and performance.
            </motion.p>
            <motion.div className="flex flex-wrap items-center gap-3" {...entrance(0.12, 8)}>
              <Link
                to="/projects"
                className="group inline-flex items-center gap-2 rounded-full bg-ember px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_36px_rgba(234,88,12,0.4)] transition hover:bg-[#c2410c] active:scale-[0.97]"
              >
                Explore Our Projects
                <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center rounded-full border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-white hover:bg-white hover:text-black active:scale-[0.97]"
              >
                Contact Us
              </Link>
            </motion.div>
          </div>
          <motion.div className="mt-6 inline-flex items-center gap-2 text-sm text-white/85" {...entrance(0.42)}>
            <ShieldCheck size={18} className="text-ember" />
            <span>Safety-first delivery</span>
          </motion.div>
        </div>

        {/* Floating glass telemetry bar */}
        <motion.div
          className="grid grid-cols-2 overflow-hidden rounded-2xl border border-white/15 bg-black/55 md:grid-cols-[1.4fr_repeat(3,1fr)_0.8fr_0.8fr] lg:bg-white/[0.07] lg:backdrop-blur-md"
          {...entrance(0.5, 24)}
        >
          <div className="col-span-2 border-b border-white/10 p-4 md:col-span-1 md:border-b-0 md:border-r">
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-white/55">
              <span>Project Snapshot</span>
              <span>2025</span>
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold uppercase tracking-tight text-white">Infrastructure Delivery</h2>
          </div>
          {telemetry.map((row, index) => (
            <div key={row.label} className={`border-white/10 p-4 ${telemetryCell[index]}`}>
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/55">{row.label}</div>
              <div className="mt-2 text-sm font-semibold text-white">{row.value}</div>
            </div>
          ))}
          <div className="border-r border-white/10 p-4">
            <div className="font-display text-3xl font-extrabold text-ember"><CountUp value="15+" /></div>
            <div className="text-xs text-white/70">Deliveries</div>
          </div>
          <div className="p-4">
            <div className="font-display text-3xl font-extrabold text-ember"><CountUp value="99%" /></div>
            <div className="text-xs text-white/70">Safety focus</div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
