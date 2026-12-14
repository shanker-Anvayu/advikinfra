import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, MapPinned } from 'lucide-react'
import { motion, useMotionValue, useReducedMotion, useScroll, useTransform } from 'motion/react'
import p1 from '../../assets/projects/p1 (1).jpg'
import { projectPhoto } from '../../data/sitePhotos'
import { Reveal } from '../motion/Reveal'
import { useMediaQuery } from '../motion/hooks'

const INK = '#050505'
const pad = (n) => String(n).padStart(2, '0')
// Stacking only where a whole card fits beside the sticky header, so no text is ever cut off.
const STACK_QUERY = '(min-width: 1024px) and (min-height: 720px)'
const HEADER_TOP = 88
const CARD_TOP = 232
const PEEK = 14

/** Scroll distance (px from the stack's top reaching the viewport top) at which card i pins. */
const pinAt = (i, { card, gap }) => i * (card + gap) - CARD_TOP - i * PEEK

function SpecPlate({ project, index, total }) {
  return (
    <div className="flex h-full flex-col bg-white p-6 text-[#050505] md:p-8">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-black/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-ember">{project.category}</span>
          <span className="rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white" style={{ backgroundColor: INK }}>
            {project.is_ongoing ? 'Ongoing' : 'Completed'}
          </span>
        </div>
        <span aria-hidden="true" className="shrink-0 font-mono text-xs tracking-[0.2em] text-black/40">
          {pad(index + 1)} / {pad(total)}
        </span>
      </div>
      <h3 className="font-display text-3xl font-extrabold uppercase leading-[0.98] tracking-tight md:text-4xl">{project.project_name || project.title}</h3>
      <div className="mt-4 flex items-start gap-2 text-sm text-slate-600">
        <MapPinned size={16} className="mt-0.5 shrink-0 text-ember" />
        {project.location}
      </div>
      <p className="mt-4 line-clamp-4 text-sm leading-6 text-slate-700">{project.scope_of_work || project.summary || project.description}</p>
      <div className="mt-auto pt-6">
        <Link
          to={`/projects/${project.slug}`}
          className="group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-ember active:scale-[0.97]"
          style={{ backgroundColor: INK }}
        >
          View Details
          <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  )
}

function Header({ counter, total }) {
  return (
    <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
      <div>
        <div className="eyebrow mb-3 text-ember">Selected work</div>
        <h2 className="display-lg text-white">Project highlights</h2>
      </div>
      <div className="flex items-center gap-6">
        <span aria-hidden="true" className="font-mono text-sm tracking-[0.2em] text-white/60">
          <motion.span className="text-white">{counter ?? '01'}</motion.span> / {pad(total)}
        </span>
        <Link
          to="/projects"
          className="group inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-white hover:bg-white hover:text-black"
        >
          View all projects <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  )
}

function Card({ project, index, total, scrolled, metrics, stacking, className }) {
  const photo = projectPhoto(project, p1)
  const isLast = index === total - 1
  // 0 → 1 while the next card travels the last card-height before pinning over this one.
  const covered = useTransform(() => {
    // Read every source first: computed values subscribe to what the first run reads.
    const m = metrics.get()
    const y = scrolled.get()
    if (isLast || !m.card) return 0
    const end = pinAt(index + 1, m)
    return Math.min(1, Math.max(0, (y - (end - m.card)) / m.card))
  })
  const scale = useTransform(covered, [0, 1], [1, 0.94])
  const dim = useTransform(covered, [0, 1], [0, 0.6])

  return (
    <motion.article
      className={`relative grid overflow-hidden rounded-[1.75rem] border border-white/10 shadow-[0_-20px_60px_rgba(0,0,0,0.55)] lg:grid-cols-[0.9fr_1.1fr] ${stacking ? 'sticky' : ''} ${className}`}
      style={{
        backgroundColor: INK,
        ...(stacking
          ? { top: CARD_TOP + index * PEEK, height: `min(540px, calc(100dvh - ${CARD_TOP + 40 + (total - 1) * PEEK}px))`, scale, transformOrigin: '50% 0%' }
          : {}),
      }}
    >
      <div className="order-2 lg:order-1">
        <SpecPlate project={project} index={index} total={total} />
      </div>
      <div className="relative order-1 h-56 overflow-hidden sm:h-72 lg:order-2 lg:h-full">
        <img src={photo.src} alt={photo.alt} className="h-full w-full object-cover" loading="lazy" decoding="async" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-black/25" />
        <span aria-hidden="true" className="absolute right-5 top-4 font-display text-6xl font-extrabold text-white/90 md:text-7xl">{pad(index + 1)}</span>
      </div>
      {stacking && <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ backgroundColor: INK, opacity: dim }} />}
    </motion.article>
  )
}

/** Pitch-black sticky card stack: each project pins and recedes as the next glides over it. */
export default function ProjectShowcase({ projects }) {
  const stackRef = useRef(null)
  const reduce = useReducedMotion()
  const fits = useMediaQuery(STACK_QUERY)
  const stacking = fits && !reduce
  const { scrollYProgress } = useScroll({ target: stackRef, offset: ['start start', 'end end'] })
  const metrics = useMotionValue({ card: 0, gap: 0, range: 0 })
  const scrolled = useTransform(() => scrollYProgress.get() * metrics.get().range)
  const counter = useTransform(() => {
    const m = metrics.get()
    const y = scrolled.get()
    let current = 1
    for (let i = 1; i < projects.length; i += 1) if (m.card && y >= pinAt(i, m)) current = i + 1
    return pad(current)
  })

  useEffect(() => {
    const stack = stackRef.current
    if (!stack || !stacking) return undefined
    const measure = () => {
      const first = stack.firstElementChild
      if (!first) return
      const card = first.offsetHeight
      const gap = parseFloat(getComputedStyle(first).marginBottom) || 0
      metrics.set({ card, gap, range: Math.max(1, stack.offsetHeight - window.innerHeight) })
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(stack)
    window.addEventListener('resize', measure)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [metrics, stacking])

  return (
    <section className="relative py-20 text-white md:py-28" style={{ backgroundColor: INK }}>
      <div className="section-shell max-w-6xl">
        <div className={stacking ? 'sticky z-20 pb-8' : 'pb-10'} style={stacking ? { top: HEADER_TOP, backgroundColor: INK } : undefined}>
          <Reveal>
            <Header counter={stacking ? counter : null} total={projects.length} />
          </Reveal>
        </div>

        <div ref={stackRef} className="relative">
          {projects.map((project, index) => (
            <Card
              key={project.slug ?? project.id ?? project.project_name}
              project={project}
              index={index}
              total={projects.length}
              scrolled={scrolled}
              metrics={metrics}
              stacking={stacking}
              className={index === projects.length - 1 ? '' : stacking ? 'mb-[45vh]' : 'mb-8'}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
