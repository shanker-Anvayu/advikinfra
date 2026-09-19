import { useEffect, useMemo, useState } from 'react'
import { ArrowRight, Factory, HardHat, MapPinned } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import SectionHeader from '../components/SectionHeader'
import p1 from '../assets/projects/p1 (1).jpg'
import { projectOverviewData } from '../data/siteContent'
import { fetchPublishedProjects } from '../lib/supabase'

export default function ProjectsPage() {
  const [projectData, setProjectData] = useState(projectOverviewData)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [activeFilter, setActiveFilter] = useState('All')

  useEffect(() => {
    let active = true

    const loadProjects = async () => {
      setLoading(true)
      const { data, error: supabaseError } = await fetchPublishedProjects()

      if (!active) return

      if (supabaseError && (!Array.isArray(data) || data.length === 0)) {
        setError('Supabase data is temporarily unavailable. Showing the approved project profile set.')
        setProjectData(projectOverviewData)
      } else {
        setProjectData(data && data.length ? data : projectOverviewData)
        setError('')
      }

      setLoading(false)
    }

    loadProjects()

    return () => {
      active = false
    }
  }, [])

  const filters = useMemo(() => ['All', ...new Set(projectData.map((project) => project.category).filter(Boolean))], [projectData])

  const visibleProjects = useMemo(() => {
    if (activeFilter === 'All') return projectData
    return projectData.filter((project) => project.category === activeFilter)
  }, [activeFilter, projectData])

  const featuredProjects = projectData.filter((project) => project.is_featured).slice(0, 3)
  const featuredSlugs = new Set(featuredProjects.map((project) => project.slug))
  const portfolioProjects = visibleProjects.filter((project) => !featuredSlugs.has(project.slug))
  const defaultProjectImage = projectOverviewData[0]?.image_url || projectOverviewData[0]?.image || p1

  return (
    <>
      <PageHero title="Projects" description="A portfolio of civil engineering and infrastructure works delivered with technical discipline, operational focus, and quality-led execution." breadcrumb="Projects" />

      <section className="section-shell py-16 md:py-20">
        <SectionHeader
          eyebrow="Featured work"
          title="Featured projects"
          description="High-impact infrastructure and execution-led works that reflect Adhvik Infra Projects Pvt Ltd’s project capability."
        />

        {error && <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">{error}</div>}

        {loading ? (
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[...Array(3)].map((_, index) => (
              <div key={index} className="animate-pulse rounded-3xl border border-slate-200 bg-slate-100 p-4">
                <div className="h-72 rounded-2xl bg-slate-200" />
                <div className="mt-4 h-6 w-2/3 rounded bg-slate-200" />
                <div className="mt-3 h-4 w-1/2 rounded bg-slate-200" />
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <article key={project.id ?? project.project_name} className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft">
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={project.image || project.image_url || defaultProjectImage}
                    alt={project.project_name}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d2d42]/90 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white">
                    <span className="rounded-full bg-white/10 px-2.5 py-1 backdrop-blur-sm">{project.category}</span>
                    <span className="rounded-full bg-sand px-2.5 py-1 font-medium text-navy">{project.is_ongoing ? 'Ongoing' : 'Completed'}</span>
                  </div>
                </div>
                <div className="space-y-4 p-6">
                  <h3 className="text-2xl font-bold text-navy">{project.project_name}</h3>
                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <MapPinned size={16} className="text-sand" />
                    {project.location}
                  </div>
                  <p className="text-sm leading-7 text-slate-600">{project.scope_of_work}</p>
                  <Link to={`/projects/${project.slug}`} className="inline-flex items-center gap-2 text-sm font-semibold text-navy">
                    View project details <ArrowRight size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="section-shell">
          <SectionHeader
            eyebrow="Project portfolio"
            title="All projects"
            description="Browse the full project record across power, civil, industrial, and residential sectors."
          />

          <div className="mt-8 flex flex-wrap gap-3">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                  activeFilter === filter
                    ? 'border-navy bg-navy text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {!loading && portfolioProjects.length === 0 ? (
            <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
              No projects match the selected filter.
            </div>
          ) : (
            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {portfolioProjects.map((project) => (
                <article key={project.id ?? project.project_name} className="rounded-3xl border border-slate-200 bg-concrete p-5 shadow-soft">
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-sand">{project.category}</span>
                    <span className="rounded-full bg-sand px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-navy">{project.is_ongoing ? 'Ongoing' : 'Completed'}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-navy">{project.project_name}</h3>
                  <div className="mt-3 grid gap-3 text-sm text-slate-600 md:grid-cols-2">
                    <div className="flex items-start gap-2"><Factory size={16} className="mt-1 text-sand" /><span><strong className="text-navy">Client:</strong> {project.client_name}</span></div>
                    <div className="flex items-start gap-2"><HardHat size={16} className="mt-1 text-sand" /><span><strong className="text-navy">Project:</strong> {project.project || project.location}</span></div>
                    <div className="flex items-start gap-2"><MapPinned size={16} className="mt-1 text-sand" /><span><strong className="text-navy">Location:</strong> {project.location}</span></div>
                    <div className="flex items-start gap-2"><ArrowRight size={16} className="mt-1 text-sand" /><span><strong className="text-navy">Year:</strong> {project.year}</span></div>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-slate-600">{project.scope_of_work}</p>
                  <Link to={`/projects/${project.slug}`} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-navy">
                    View details <ArrowRight size={16} />
                  </Link>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
