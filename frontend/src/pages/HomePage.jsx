import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import {
  ArrowRight,
  Building2,
  ChevronDown,
  ClipboardList,
  HardHat,
  Landmark,
  MapPinned,
  ShieldCheck,
  Truck,
  Wrench,
} from 'lucide-react'
import p1 from '../assets/projects/p1 (1).jpg'
import p2 from '../assets/projects/p2 (1).jpg'
import p3 from '../assets/projects/p3 (1).jpg'
import { companyProfile, gallery, infrastructureSectors, projectOverviewData, services, stats, values } from '../data/siteContent'
import { fetchPublishedProjects } from '../lib/supabase'
import CountUp from '../components/motion/CountUp'
import StatValue from '../components/StatValue'
import { ClipReveal, DrawCheck, MaskLine, Reveal, SettleImage, Stagger, StaggerItem } from '../components/motion/Reveal'
import { EASE_OUT, useEnterDelay, useIsDesktop } from '../components/motion/hooks'

const iconMap = {
  Building2,
  Road: Truck,
  HardHat,
  Landmark,
  Droplets: Wrench,
  ClipboardList,
}

const approachSteps = [
  { icon: ClipboardList, title: 'Planning & coordination', body: 'Clear schedules, coordinated execution, and disciplined field oversight.' },
  { icon: HardHat, title: 'Site execution', body: 'Safety-led construction processes driven by quality assurance and accountability.' },
  { icon: Landmark, title: 'Structural integrity', body: 'Long-term asset value created through robust design-informed execution.' },
  { icon: ShieldCheck, title: 'Quality assurance', body: 'Measured inspections and performance-focused delivery from start to handover.' },
]

function useEntrance() {
  const reduce = useReducedMotion()
  const enterDelay = useEnterDelay()
  return (delay, y = 14) => ({
    initial: reduce ? false : { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay: enterDelay + delay, ease: EASE_OUT },
  })
}

function Hairline({ delay }) {
  const reduce = useReducedMotion()
  const enterDelay = useEnterDelay()
  return (
    <motion.span
      aria-hidden="true"
      className="absolute inset-x-0 bottom-0 h-px origin-left bg-white/10"
      initial={reduce ? false : { scaleX: 0 }}
      animate={{ scaleX: 1 }}
      transition={{ duration: 0.7, delay: enterDelay + delay, ease: EASE_OUT }}
    />
  )
}

function HomeHero() {
  const heroRef = useRef(null)
  const reduce = useReducedMotion()
  const isDesktop = useIsDesktop()
  const enterDelay = useEnterDelay()
  const entrance = useEntrance()

  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '15%'])
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.08, 1])
  const { scrollY } = useScroll()
  const chevronOpacity = useTransform(scrollY, [0, 80], [1, 0])
  const parallax = isDesktop && !reduce

  return (
    <section ref={heroRef} className="relative isolate overflow-hidden bg-[#141c1e] text-white">
      <div className="absolute inset-0">
        <motion.img
          src={p3}
          alt="Adhvik Infra Projects construction site"
          className="h-full w-full object-cover object-center will-change-transform"
          fetchPriority="high"
          style={parallax ? { y: imageY, scale: imageScale } : undefined}
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(20,28,30,0.78)_0%,rgba(20,28,30,0.42)_42%,rgba(20,28,30,0.18)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(201,107,60,0.18),transparent_28%)]" />
      </div>

      <div className="section-shell relative z-10 grid min-h-[88vh] items-center gap-10 py-20 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="max-w-2xl pt-3">
          <motion.div
            className="mb-6 inline-flex items-center rounded-full border border-white/15 bg-white/8 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/80 lg:backdrop-blur-sm"
            {...entrance(0)}
          >
            Established {companyProfile.established} | Civil Engineering & Infrastructure
          </motion.div>
          <h1 className="max-w-3xl text-4xl font-black leading-[1.06] tracking-[-0.04em] text-white md:text-6xl">
            <MaskLine delay={0.05}>Building Reliability</MaskLine>
            <MaskLine className="mt-2" delay={0.14}>Through</MaskLine>
            <MaskLine className="mt-2" delay={0.23} innerClassName="text-sand">
              <motion.span
                className="bg-[linear-gradient(rgba(201,107,60,0.55),rgba(201,107,60,0.55))] bg-left-bottom bg-no-repeat"
                initial={reduce ? false : { backgroundSize: '0% 0.07em' }}
                animate={{ backgroundSize: '100% 0.07em' }}
                transition={{ duration: 0.9, delay: enterDelay + 0.85, ease: EASE_OUT }}
              >
                Quality & Performance
              </motion.span>
            </MaskLine>
          </h1>
          <motion.p className="mt-6 max-w-xl text-base leading-8 text-[#F4F3F0]/85 md:text-lg" {...entrance(0.3)}>
            Engineering and infrastructure solutions delivered with quality, safety and performance.
          </motion.p>

          <motion.div className="mt-8 flex flex-col gap-4 sm:flex-row" {...entrance(0.12, 8)}>
            <Link
              to="/projects"
              className="group inline-flex items-center justify-center gap-2 rounded-md bg-sand px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(201,107,60,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-copper active:translate-y-0 active:scale-[0.98]"
            >
              Explore Our Projects
              <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-md border border-white/30 bg-white/8 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-white/12 active:scale-[0.98] lg:backdrop-blur-md"
            >
              Contact Us
            </Link>
          </motion.div>

          <motion.div className="mt-8 flex items-center gap-4 text-sm text-[#F8F7F4]" {...entrance(0.45)}>
            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-3 py-2 lg:backdrop-blur-sm">
              <ShieldCheck size={18} className="text-sand" />
              <span className="text-white/90">Safety-first delivery</span>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="relative self-end justify-self-end lg:w-[420px]"
          initial={reduce ? false : { opacity: 0, x: 48, rotate: 1.5 }}
          animate={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 90, damping: 18, delay: enterDelay + 0.35 }}
        >
          <div className="rounded-2xl border border-white/20 bg-white/10 p-5 shadow-[0_25px_60px_rgba(15,23,42,0.28)] lg:backdrop-blur-[14px]">
            <div className="rounded-xl border border-white/15 bg-[#1e2528]/55 p-4 shadow-inner shadow-black/10">
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-[#D9D5D0]">
                <span>Project Snapshot</span>
                <span className="font-mono">2025</span>
              </div>
              <h2 className="mt-5 text-2xl font-bold text-white">Infrastructure Delivery</h2>
              <div className="mt-6 space-y-5">
                <div className="relative flex items-center justify-between pb-4">
                  <span className="text-[#D9D5D0]">Execution</span>
                  <span className="font-semibold text-white">Road & Civil Works</span>
                  <Hairline delay={0.75} />
                </div>
                <div className="relative flex items-center justify-between pb-4">
                  <span className="text-[#D9D5D0]">Coverage</span>
                  <span className="font-semibold text-white">Multi-sector sites</span>
                  <Hairline delay={0.9} />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#D9D5D0]">Quality</span>
                  <span className="font-semibold text-white">Scheduled & safe</span>
                </div>
              </div>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3 text-sm text-white">
              <div className="rounded-lg border border-white/10 bg-[#F8F7F4]/6 p-3 lg:backdrop-blur-sm">
                <div className="text-2xl font-black text-sand"><CountUp value="15+" /></div>
                <div className="mt-1 text-[#E7E5E1]">Deliveries</div>
              </div>
              <div className="rounded-lg border border-white/10 bg-[#F8F7F4]/6 p-3 lg:backdrop-blur-sm">
                <div className="text-2xl font-black text-sand"><CountUp value="99%" /></div>
                <div className="mt-1 text-[#E7E5E1]">Safety focus</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/80" style={{ opacity: chevronOpacity }} aria-hidden="true">
        <div className="animate-bounce motion-reduce:animate-none">
          <ChevronDown size={26} />
        </div>
      </motion.div>
    </section>
  )
}

function ApproachStep({ step, index, total, progress, reduce }) {
  const start = index / total
  const end = (index + 1) / total
  const fill = useTransform(progress, [start, end], [0, 1])
  const lit = useTransform(progress, [start, start + 0.12], [0, 1])
  const textOpacity = useTransform(progress, [start, start + 0.12], [0.45, 1])
  const iconColor = useTransform(lit, [0, 1], ['#C96B3C', '#252525'])
  const Icon = step.icon

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[2px] bg-white/10">
        <motion.div className="h-full origin-left bg-sand" style={{ scaleX: reduce ? 1 : fill }} />
      </div>
      <div className="mb-4 flex items-start justify-between">
        <motion.div
          className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-sand/60"
          style={{ color: reduce ? '#252525' : iconColor }}
        >
          <motion.span aria-hidden="true" className="absolute inset-0 rounded-xl bg-sand" style={{ opacity: reduce ? 1 : lit }} />
          <Icon size={22} className="relative" />
        </motion.div>
        <span aria-hidden="true" className="font-mono text-xs tracking-[0.2em] text-white/45">
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
      </div>
      <motion.div style={{ opacity: reduce ? 1 : textOpacity }}>
        <h3 className="text-lg font-bold">{step.title}</h3>
        <p className="mt-3 text-sm leading-7 text-slate-200">{step.body}</p>
      </motion.div>
    </div>
  )
}

function ApproachSteps() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.55'] })

  return (
    <div ref={ref} className="grid gap-5 md:grid-cols-2">
      {approachSteps.map((step, index) => (
        <ApproachStep key={step.title} step={step} index={index} total={approachSteps.length} progress={scrollYProgress} reduce={reduce} />
      ))}
    </div>
  )
}

export default function HomePage() {
  const [projectData, setProjectData] = useState(projectOverviewData)

  useEffect(() => {
    let active = true

    const loadProjects = async () => {
      const { data, error } = await fetchPublishedProjects()
      if (!active) return

      if (error) {
        console.error('Home page project load failed:', error)
        setProjectData(projectOverviewData)
        return
      }

      setProjectData(data && data.length ? data : projectOverviewData)
    }

    loadProjects()
    return () => {
      active = false
    }
  }, [])

  const highlightedProjectIds = [
    'coal-handling-plant',
    'ash-handling-plant',
    'residential-development',
    'south-central-railway-cess-repair',
  ]

  const highlightedProjects = projectData.filter((project) => highlightedProjectIds.includes(project.id) || highlightedProjectIds.includes(project.slug))

  return (
    <>
      <HomeHero />

      <section className="section-shell py-16 md:py-20">
        <Stagger className="grid gap-6 md:grid-cols-2 xl:grid-cols-4" stagger={0.08}>
          {stats.map((stat) => (
            <StaggerItem key={stat.label} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
              <div className="text-3xl font-black text-navy"><StatValue value={stat.value} /></div>
              <div className="mt-3 text-sm font-medium uppercase tracking-[0.18em] text-slate-500">{stat.label}</div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="section-shell">
          <Reveal className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-sand">Who we are</div>
              <h2 className="text-3xl font-black tracking-tight text-navy md:text-4xl">
                Built for resilience, execution and lasting value
              </h2>
            </div>
            <Link to="/about" className="group inline-flex items-center gap-2 text-sm font-semibold text-navy">
              Learn about us <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <ClipReveal className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-50">
              <SettleImage
                src={p2}
                alt="Adhvik Infra Projects project execution"
                className="h-full min-h-[360px] w-full object-cover object-center"
                loading="lazy"
                decoding="async"
              />
            </ClipReveal>

            <Reveal className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-soft" delay={0.1}>
              <p className="text-base leading-8 text-slate-600">{companyProfile.description}</p>
              <Stagger className="space-y-4" stagger={0.08} delay={0.1}>
                {values.map((value, index) => (
                  <StaggerItem key={value} className="flex items-start gap-3 rounded-xl bg-concrete p-4" y={10}>
                    <DrawCheck size={20} className="mt-0.5 shrink-0 text-sand" delay={0.15 + index * 0.08} />
                    <p className="text-sm font-medium text-slate-700">{value}</p>
                  </StaggerItem>
                ))}
              </Stagger>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="section-shell">
          <Reveal className="mb-12 max-w-2xl">
            <div className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-sand">What we do</div>
            <h2 className="text-3xl font-black tracking-tight text-navy md:text-4xl">
              Engineering services shaped around infrastructure performance
            </h2>
          </Reveal>

          <Stagger className="grid gap-6 md:grid-cols-2 xl:grid-cols-3" stagger={0.08}>
            {services.map((service) => {
              const Icon = iconMap[service.icon] || Building2
              return (
                <StaggerItem key={service.title} className="h-full">
                  <div className="group relative h-full overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-slate-300">
                    <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-sand transition-transform duration-500 ease-out group-hover:scale-x-100" />
                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-navy text-white transition-colors duration-300 group-hover:bg-sand">
                      <Icon size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-navy">{service.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-600">{service.short}</p>
                    <Stagger as="ul" className="mt-5 space-y-2 text-sm text-slate-600" stagger={0.07} delay={0.25}>
                      {service.bullets.map((bullet) => (
                        <StaggerItem as="li" key={bullet} className="flex items-center gap-2" y={0} x={-6}>
                          <span className="h-1.5 w-1.5 rounded-full bg-sand" />
                          {bullet}
                        </StaggerItem>
                      ))}
                    </Stagger>
                  </div>
                </StaggerItem>
              )
            })}
          </Stagger>
        </div>
      </section>

      <section className="overflow-x-clip bg-white py-16 md:py-20">
        <div className="section-shell">
          <Reveal className="mb-12 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-sand">Selected work</div>
              <h2 className="text-3xl font-black tracking-tight text-navy md:text-4xl">Project highlights</h2>
            </div>
            <Link to="/projects" className="group inline-flex items-center gap-2 text-sm font-semibold text-navy">
              View all projects <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <Stagger className="grid gap-6 lg:grid-cols-2" stagger={0.1} amount={0.1}>
            {highlightedProjects.map((project, index) => (
              <StaggerItem
                as="article"
                key={project.slug ?? project.id ?? project.project_name}
                className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 shadow-soft"
                x={index % 2 === 0 ? -40 : 40}
                y={24}
                duration={0.8}
              >
                <ClipReveal className="relative h-64 overflow-hidden" delay={0.1}>
                  <img
                    src={project.image_url || project.image || p1}
                    alt={project.project_name || project.title}
                    className="h-full w-full object-cover transition duration-500 hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d2d42]/85 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 text-sm text-white">
                    <span className="rounded-full bg-white/10 px-3 py-1">{project.category}</span>
                    <Reveal as="span" className="rounded-full bg-sand px-3 py-1 font-medium text-navy" delay={0.7} y={6}>
                      {project.is_ongoing ? 'Ongoing' : 'Completed'}
                    </Reveal>
                  </div>
                </ClipReveal>
                <div className="space-y-4 p-6">
                  <h3 className="text-2xl font-bold text-navy">{project.project_name || project.title}</h3>
                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <MapPinned size={16} className="text-sand" />
                    {project.location}
                  </div>
                  <p className="text-sm leading-7 text-slate-600">{project.scope_of_work || project.summary || project.description}</p>
                  <Link
                    to={`/projects/${project.slug}`}
                    className="group inline-flex items-center gap-2 rounded-md bg-navy px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0d2d42]/90 active:scale-[0.97]"
                  >
                    View Details
                    <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="section-shell">
          <Reveal className="mb-12 max-w-2xl">
            <div className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-sand">Core sectors</div>
            <h2 className="text-3xl font-black tracking-tight text-navy md:text-4xl">Infrastructure capabilities</h2>
          </Reveal>

          <Stagger className="grid gap-6 md:grid-cols-2 xl:grid-cols-3" stagger={0.05}>
            {infrastructureSectors.map((sector) => (
              <StaggerItem key={sector.title} className="rounded-3xl border border-slate-200 bg-white p-7 shadow-soft" duration={0.45}>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-concrete text-navy">
                  <Building2 size={20} />
                </div>
                <h3 className="text-xl font-bold text-navy">{sector.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-600">{sector.description}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="bg-[#0d2d42] py-16 text-white md:py-20">
        <div className="section-shell">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
            <Reveal>
              <div className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-sand">Our approach</div>
              <h2 className="text-3xl font-black tracking-tight md:text-4xl">From planning to performance</h2>
            </Reveal>
            <ApproachSteps />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="section-shell">
          <Reveal className="mb-12 max-w-2xl">
            <div className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-sand">Project gallery</div>
            <h2 className="text-3xl font-black tracking-tight text-navy md:text-4xl">Infrastructure in motion</h2>
          </Reveal>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {gallery.map((image, index) => (
              <ClipReveal key={image} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft" delay={index * 0.09}>
                <img src={image} alt="Project site" className="h-72 w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" decoding="async" />
              </ClipReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
