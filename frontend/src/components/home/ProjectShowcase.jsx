import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, MapPinned } from 'lucide-react'
import { motion, useMotionValue, useReducedMotion, useScroll, useTransform } from 'motion/react'
import p1 from '../../assets/projects/p1 (1).jpg'
import { projectPhoto } from '../../data/sitePhotos'
import { Reveal } from '../motion/Reveal'
import { useIsDesktop } from '../motion/hooks'

const pad = (n) => String(n).padStart(2, '0')

function SpecPlate({ project, className = '' }) {
  return (
    <div className={`rounded-2xl bg-white p-6 text-ink shadow-[0_30px_60px_rgba(0,0,0,0.45)] md:p-7 ${className}`}>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <span className="rounded-full border border-black/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-ember">{project.category}</span>
        <span className="rounded-full bg-ink px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white">{project.is_ongoing ? 'Ongoing' : 'Completed'}</span>
      </div>
      <h3 className="font-display text-2xl font-extrabold uppercase leading-[0.98] tracking-tight md:text-3xl">{project.project_name || project.title}</h3>
      <div className="mt-3 flex items-start gap-2 text-sm text-slate-500">
        <MapPinned size={16} className="mt-0.5 shrink-0 text-ember" />
        {project.location}
      </div>
      <p className="mt-3 line-clamp-4 text-sm leading-6 text-slate-600">{project.scope_of_work || project.summary || project.description}</p>
      <Link
        to={`/projects/${project.slug}`}
        className="group mt-5 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-ember active:scale-[0.97]"
      >
        View Details
        <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
      </Link>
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
        {counter && (
          <span aria-hidden="true" className="font-mono text-sm tracking-[0.2em] text-white/50">
            <motion.span className="text-white">{counter}</motion.span> / {pad(total)}
          </span>
        )}
        <Link to="/projects" className="group inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-white hover:bg-white hover:text-black">
          View all projects <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  )
}

function PinnedTrack({ projects }) {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)
  const [distance, setDistance] = useState(0)
  const distanceValue = useMotionValue(0)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
  const x = useTransform(() => -scrollYProgress.get() * distanceValue.get())
  const imageX = useTransform(scrollYProgress, [0, 1], ['-7%', '7%'])
  const counter = useTransform(scrollYProgress, (p) => pad(Math.min(projects.length, Math.floor(p * projects.length) + 1)))

  useEffect(() => {
    const track = trackRef.current
    if (!track) return undefined
    const measure = () => {
      const next = Math.max(0, track.scrollWidth - window.innerWidth)
      distanceValue.set(next)
      setDistance(next)
    }
    const observer = new ResizeObserver(measure)
    observer.observe(track)
    window.addEventListener('resize', measure)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [distanceValue])

  return (
    <section ref={sectionRef} className="relative bg-ink" style={{ height: `calc(100dvh + ${distance}px)` }}>
      <div className="sticky top-0 flex h-[100dvh] flex-col justify-center gap-10 overflow-hidden pt-20">
        <div className="section-shell w-full">
          <Header counter={counter} total={projects.length} />
        </div>
        <motion.div ref={trackRef} className="flex w-max gap-10 pl-[max(2rem,calc((100vw-1200px)/2+2rem))] pr-[12vw] will-change-transform" style={{ x }}>
          {projects.map((project, index) => {
            const photo = projectPhoto(project, p1)
            return (
              <article key={project.slug ?? project.id ?? project.project_name} className="relative h-[62dvh] w-[min(76vw,1060px)] shrink-0">
                <div className="absolute inset-y-0 right-0 w-[80%] overflow-hidden rounded-3xl bg-white/5">
                  <motion.img
                    src={photo.src}
                    alt={photo.alt}
                    className="h-full w-full object-cover"
                    style={{ x: imageX, scale: 1.18 }}
                    loading="lazy"
                    decoding="async"
                  />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-transparent" />
                  <span aria-hidden="true" className="absolute right-6 top-5 font-display text-7xl font-extrabold text-white/80">{pad(index + 1)}</span>
                </div>
                <SpecPlate project={project} className="absolute bottom-[8%] left-0 w-[46%] max-w-[440px]" />
              </article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

function SwipeTrack({ projects }) {
  return (
    <section className="relative bg-ink py-20">
      <div className="section-shell">
        <Reveal>
          <Header total={projects.length} />
        </Reveal>
      </div>
      <div className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-6 [scrollbar-width:none] sm:px-6 [&::-webkit-scrollbar]:hidden">
        {projects.map((project, index) => {
          const photo = projectPhoto(project, p1)
          return (
            <article key={project.slug ?? project.id ?? project.project_name} className="w-[86vw] max-w-[520px] shrink-0 snap-start">
              <div className="relative h-60 overflow-hidden rounded-3xl sm:h-72">
                <img src={photo.src} alt={photo.alt} className="h-full w-full object-cover" loading="lazy" decoding="async" />
                <span aria-hidden="true" className="absolute right-4 top-3 font-display text-5xl font-extrabold text-white/85">{pad(index + 1)}</span>
              </div>
              <SpecPlate project={project} className="relative mx-3 -mt-12" />
            </article>
          )
        })}
      </div>
    </section>
  )
}

/** Citadel-style showcase: pinned horizontal track on desktop, native swipe carousel on touch. */
export default function ProjectShowcase({ projects }) {
  const isDesktop = useIsDesktop()
  const reduce = useReducedMotion()
  return isDesktop && !reduce ? <PinnedTrack projects={projects} /> : <SwipeTrack projects={projects} />
}
