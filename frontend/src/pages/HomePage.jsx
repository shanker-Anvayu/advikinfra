import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Building2,
  CheckCircle2,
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

const iconMap = {
  Building2,
  Road: Truck,
  HardHat,
  Landmark,
  Droplets: Wrench,
  ClipboardList,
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
      <section className="relative isolate overflow-hidden bg-[#141c1e] text-white">
        <div className="absolute inset-0">
          <img
            src={p3}
            alt="Adhvik Infra Projects construction site"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(20,28,30,0.78)_0%,rgba(20,28,30,0.42)_42%,rgba(20,28,30,0.18)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(201,107,60,0.18),transparent_28%)]" />
        </div>

        <div className="section-shell relative z-10 grid min-h-[88vh] items-center gap-10 py-20 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="max-w-2xl pt-3">
            <div className="mb-6 inline-flex items-center rounded-full border border-white/15 bg-white/8 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/80 backdrop-blur-sm">
              Established {companyProfile.established} | Civil Engineering & Infrastructure
            </div>
            <h1 className="max-w-3xl text-4xl font-black leading-[1.06] tracking-[-0.04em] text-white md:text-6xl">
              Building Reliability
              <span className="mt-2 block">Through</span>
              <span className="mt-2 block text-sand">Quality & Performance</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-[#F4F3F0]/85 md:text-lg">
              Engineering and infrastructure solutions delivered with quality, safety and performance.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/projects"
                className="group inline-flex items-center justify-center gap-2 rounded-md bg-sand px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(201,107,60,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-copper"
              >
                Explore Our Projects
                <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-md border border-white/30 bg-white/8 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:bg-white/12"
              >
                Contact Us
              </Link>
            </div>

            <div className="mt-8 flex items-center gap-4 text-sm text-[#F8F7F4]">
              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-3 py-2 backdrop-blur-sm">
                <ShieldCheck size={18} className="text-sand" />
                <span className="text-white/90">Safety-first delivery</span>
              </div>
            </div>
          </div>

          <div className="relative self-end justify-self-end lg:w-[420px]">
            <div className="rounded-2xl border border-white/20 bg-white/10 p-5 shadow-[0_25px_60px_rgba(15,23,42,0.28)] backdrop-blur-[14px]">
              <div className="rounded-xl border border-white/15 bg-[#1e2528]/55 p-4 shadow-inner shadow-black/10">
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-[#D9D5D0]">
                  <span>Project Snapshot</span>
                  <span>2025</span>
                </div>
                <h2 className="mt-5 text-2xl font-bold text-white">Infrastructure Delivery</h2>
                <div className="mt-6 space-y-5">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <span className="text-[#D9D5D0]">Execution</span>
                    <span className="font-semibold text-white">Road & Civil Works</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <span className="text-[#D9D5D0]">Coverage</span>
                    <span className="font-semibold text-white">Multi-sector sites</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#D9D5D0]">Quality</span>
                    <span className="font-semibold text-white">Scheduled & safe</span>
                  </div>
                </div>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3 text-sm text-white">
                <div className="rounded-lg border border-white/10 bg-[#F8F7F4]/6 p-3 backdrop-blur-sm">
                  <div className="text-2xl font-black text-sand">15+</div>
                  <div className="mt-1 text-[#E7E5E1]">Deliveries</div>
                </div>
                <div className="rounded-lg border border-white/10 bg-[#F8F7F4]/6 p-3 backdrop-blur-sm">
                  <div className="text-2xl font-black text-sand">99%</div>
                  <div className="mt-1 text-[#E7E5E1]">Safety focus</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce text-white/80">
          <ChevronDown size={26} />
        </div>
      </section>

      <section className="section-shell py-16 md:py-20">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
              <div className="text-3xl font-black text-navy">{stat.value}</div>
              <div className="mt-3 text-sm font-medium uppercase tracking-[0.18em] text-slate-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="section-shell">
          <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-sand">Who we are</div>
              <h2 className="text-3xl font-black tracking-tight text-navy md:text-4xl">
                Built for resilience, execution and lasting value
              </h2>
            </div>
            <Link to="/about" className="inline-flex items-center gap-2 text-sm font-semibold text-navy">
              Learn about us <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-50">
              <img
                src={p2}
                alt="Adhvik Infra Projects project execution"
                className="h-full min-h-[360px] w-full object-cover object-center"
              />
            </div>

            <div className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
              <p className="text-base leading-8 text-slate-600">{companyProfile.description}</p>
              <div className="space-y-4">
                {values.map((value) => (
                  <div key={value} className="flex items-start gap-3 rounded-xl bg-concrete p-4">
                    <CheckCircle2 size={20} className="mt-0.5 text-sand" />
                    <p className="text-sm font-medium text-slate-700">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="section-shell">
          <div className="mb-12 max-w-2xl">
            <div className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-sand">What we do</div>
            <h2 className="text-3xl font-black tracking-tight text-navy md:text-4xl">
              Engineering services shaped around infrastructure performance
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => {
              const Icon = iconMap[service.icon] || Building2
              return (
                <div key={service.title} className="group rounded-3xl border border-slate-200 bg-white p-7 shadow-soft transition hover:-translate-y-1 hover:border-slate-300">
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-navy text-white">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-navy">{service.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{service.short}</p>
                  <ul className="mt-5 space-y-2 text-sm text-slate-600">
                    {service.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-sand" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="section-shell">
          <div className="mb-12 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-sand">Selected work</div>
              <h2 className="text-3xl font-black tracking-tight text-navy md:text-4xl">Project highlights</h2>
            </div>
            <Link to="/projects" className="inline-flex items-center gap-2 text-sm font-semibold text-navy">
              View all projects <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {highlightedProjects.map((project) => (
              <article key={project.slug ?? project.id ?? project.project_name} className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 shadow-soft">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image_url || project.image || p1}
                    alt={project.project_name || project.title}
                    className="h-full w-full object-cover transition duration-500 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d2d42]/85 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 text-sm text-white">
                    <span className="rounded-full bg-white/10 px-3 py-1 backdrop-blur-sm">{project.category}</span>
                    <span className="rounded-full bg-sand px-3 py-1 font-medium text-navy">{project.is_ongoing ? 'Ongoing' : 'Completed'}</span>
                  </div>
                </div>
                <div className="space-y-4 p-6">
                  <h3 className="text-2xl font-bold text-navy">{project.project_name || project.title}</h3>
                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <MapPinned size={16} className="text-sand" />
                    {project.location}
                  </div>
                  <p className="text-sm leading-7 text-slate-600">{project.scope_of_work || project.summary || project.description}</p>
                  <Link
                    to={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-2 rounded-md bg-navy px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0d2d42]/90"
                  >
                    View Details
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="section-shell">
          <div className="mb-12 max-w-2xl">
            <div className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-sand">Core sectors</div>
            <h2 className="text-3xl font-black tracking-tight text-navy md:text-4xl">Infrastructure capabilities</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {infrastructureSectors.map((sector) => (
              <div key={sector.title} className="rounded-3xl border border-slate-200 bg-white p-7 shadow-soft">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-concrete text-navy">
                  <Building2 size={20} />
                </div>
                <h3 className="text-xl font-bold text-navy">{sector.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-600">{sector.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0d2d42] py-16 text-white md:py-20">
        <div className="section-shell">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
            <div>
              <div className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-sand">Our approach</div>
              <h2 className="text-3xl font-black tracking-tight md:text-4xl">From planning to performance</h2>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-sand text-navy">
                  <ClipboardList size={22} />
                </div>
                <h3 className="text-lg font-bold">Planning & coordination</h3>
                <p className="mt-3 text-sm leading-7 text-slate-200">Clear schedules, coordinated execution, and disciplined field oversight.</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-sand text-navy">
                  <HardHat size={22} />
                </div>
                <h3 className="text-lg font-bold">Site execution</h3>
                <p className="mt-3 text-sm leading-7 text-slate-200">Safety-led construction processes driven by quality assurance and accountability.</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-sand text-navy">
                  <Landmark size={22} />
                </div>
                <h3 className="text-lg font-bold">Structural integrity</h3>
                <p className="mt-3 text-sm leading-7 text-slate-200">Long-term asset value created through robust design-informed execution.</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-sand text-navy">
                  <ShieldCheck size={22} />
                </div>
                <h3 className="text-lg font-bold">Quality assurance</h3>
                <p className="mt-3 text-sm leading-7 text-slate-200">Measured inspections and performance-focused delivery from start to handover.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="section-shell">
          <div className="mb-12 max-w-2xl">
            <div className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-sand">Project gallery</div>
            <h2 className="text-3xl font-black tracking-tight text-navy md:text-4xl">Infrastructure in motion</h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {gallery.map((image) => (
              <div key={image} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft">
                <img src={image} alt="Project site" className="h-72 w-full object-cover transition duration-500 group-hover:scale-105" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
