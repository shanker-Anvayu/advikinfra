import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { companyProfile, infrastructureSectors, projectOverviewData, services, stats, values } from '../data/siteContent'
import { galleryPhotos, sitePhotos } from '../data/sitePhotos'
import { fetchPublishedProjects } from '../lib/supabase'
import HomeHero from '../components/home/HomeHero'
import IndiaMapStage from '../components/home/IndiaMapStage'
import ProjectShowcase from '../components/home/ProjectShowcase'
import CapabilityPanels from '../components/home/CapabilityPanels'
import ApproachSpine from '../components/home/ApproachSpine'
import VelocityTicker from '../components/motion/VelocityTicker'
import CountUp from '../components/motion/CountUp'
import { ClipReveal, DrawCheck, Reveal, Stagger, StaggerItem } from '../components/motion/Reveal'

const capabilityPhotos = [sitePhotos.columnFoundations, sitePhotos.railYard, sitePhotos.buildingScaffold, sitePhotos.frameBuildingCrane]
const tickerA = [...infrastructureSectors.map((sector) => sector.title), ...stats.map((stat) => stat.value)]
const tickerB = services.flatMap((service) => service.bullets)

function WhoWeAre() {
  const photoRef = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: photoRef, offset: ['start end', 'end start'] })
  const photoY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])

  return (
    <section className="relative bg-white py-24 text-ink md:py-32">
      <div className="section-shell">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div>
            <Reveal>
              <div className="eyebrow mb-4 text-ember">Who we are</div>
              <h2 className="display-lg">Built for resilience, execution and lasting value</h2>
            </Reveal>
            <Reveal className="mt-8 flex items-end gap-5" delay={0.1}>
              <span className="font-display text-[clamp(6rem,15vw,13rem)] font-extrabold leading-[0.8] tracking-[-0.04em] text-ember">
                <CountUp value={String(companyProfile.established)} from={companyProfile.established - 20} duration={1.6} />
              </span>
              <span aria-hidden="true" className="eyebrow mb-3 text-black/45">Est. / Hyderabad</span>
            </Reveal>
            <Reveal className="mt-8" delay={0.15}>
              <p className="max-w-xl text-base leading-8 text-slate-600">{companyProfile.description}</p>
              <Link to="/about" className="group mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-ember active:scale-[0.97]">
                Learn about us <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>

          <div className="space-y-6">
            <ClipReveal className="relative h-[340px] overflow-hidden rounded-3xl md:h-[460px]">
              <div ref={photoRef} className="absolute inset-0">
                <motion.img
                  src={sitePhotos.siteTeam.src}
                  alt={sitePhotos.siteTeam.alt}
                  className="h-full w-full object-cover"
                  style={reduce ? undefined : { y: photoY, scale: 1.18 }}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </ClipReveal>
            <Stagger as="ul" className="divide-y divide-black/10 border-y border-black/10" stagger={0.07}>
              {values.map((value, index) => (
                <StaggerItem as="li" key={value} className="flex items-start gap-4 py-4" y={10}>
                  <DrawCheck size={20} className="mt-0.5 shrink-0 text-ember" delay={0.1 + index * 0.08} />
                  <p className="text-sm font-medium text-slate-700">{value}</p>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>

        <div className="mt-24 md:mt-32">
          <Reveal className="mb-10 max-w-3xl">
            <div className="eyebrow mb-4 text-ember">What we do</div>
            <h2 className="display-lg">Engineering services shaped around infrastructure performance</h2>
          </Reveal>
          <CapabilityPanels services={services} photos={capabilityPhotos} />
        </div>

        <div className="mt-24 md:mt-32">
          <Reveal className="mb-10 max-w-3xl">
            <div className="eyebrow mb-4 text-ember">Core sectors</div>
            <h2 className="display-lg">Infrastructure capabilities</h2>
          </Reveal>
          <Stagger className="grid border-t border-black/10 md:grid-cols-2 xl:grid-cols-4" stagger={0.08}>
            {infrastructureSectors.map((sector, index) => (
              <StaggerItem
                key={sector.title}
                className="group relative border-b border-black/10 py-8 md:px-6 md:[&:not(:nth-child(2n))]:border-r xl:[&:not(:nth-child(4n))]:border-r xl:first:pl-0"
              >
                <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-ember transition-transform duration-500 group-hover:scale-x-100" />
                <span className="font-mono text-xs tracking-[0.2em] text-ember">0{index + 1}</span>
                <h3 className="mt-4 font-display text-3xl font-bold uppercase tracking-tight">{sector.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-600">{sector.description}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  )
}

function Gallery() {
  const spans = [
    'md:col-span-7 md:row-span-2 h-72 md:h-full',
    'md:col-span-5 h-60 md:h-72',
    'md:col-span-5 h-60 md:h-72',
    'md:col-span-4 h-60 md:h-80',
    'md:col-span-4 h-60 md:h-80',
    'md:col-span-4 h-60 md:h-80',
  ]
  return (
    <section className="bg-concrete py-24 md:py-32">
      <div className="section-shell">
        <Reveal className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="eyebrow mb-4 text-ember">Project gallery</div>
            <h2 className="display-lg text-ink">Infrastructure in motion</h2>
          </div>
          <span aria-hidden="true" className="font-mono text-xs tracking-[0.2em] text-black/45">NTPC TTPS · TALCHER · ODISHA</span>
        </Reveal>
        <div className="grid gap-4 md:grid-cols-12">
          {galleryPhotos.map((photo, index) => (
            <ClipReveal key={photo.src} className={`group relative overflow-hidden rounded-3xl bg-black/5 ${spans[index]}`} delay={index * 0.07}>
              <img src={photo.src} alt={photo.alt} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" loading="lazy" decoding="async" />
              <span aria-hidden="true" className="absolute left-4 top-4 rounded-full bg-black/60 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-white">
                {String(index + 1).padStart(2, '0')}
              </span>
            </ClipReveal>
          ))}
        </div>
      </div>
    </section>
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
      {/* Act 3: hero pins while the copper canvas rises over it and closes into India. */}
      <div className="relative">
        <HomeHero />
        <IndiaMapStage />
      </div>

      <VelocityTicker items={tickerA} tone="ember" />

      <ProjectShowcase projects={highlightedProjects} />

      <WhoWeAre />

      <VelocityTicker items={tickerB} tone="dark" baseVelocity={2} />

      <ApproachSpine />

      <Gallery />
    </>
  )
}
