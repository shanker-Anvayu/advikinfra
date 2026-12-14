import { useEffect, useMemo, useState } from 'react'
import { ArrowRight, Factory, HardHat, MapPinned } from 'lucide-react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import PageHero from '../components/PageHero'
import SectionHeader from '../components/SectionHeader'
import { projectOverviewData } from '../data/siteContent'
import { fetchPublishedProjects } from '../lib/supabase'
import TabBar from '../components/motion/TabBar'
import AutoHeight from '../components/motion/AutoHeight'
import { Reveal } from '../components/motion/Reveal'
import { EASE_OUT } from '../components/motion/hooks'
import { projectPhoto, sitePhotos } from '../data/sitePhotos'
import p1 from '../assets/projects/p1 (1).jpg'

const PROJECT_TABS = [
  { key: 'All', label: 'All' },
  { key: 'Power Plant Projects', label: 'Power Plant Projects' },
  { key: 'Power Transmission and Distribution', label: 'Power transmission and distribution' },
  { key: 'Railway', label: 'Railway' },
  { key: 'Industrial Infrastructure', label: 'Industrial Infrastructure' },
  { key: 'Civil Construction Works', label: 'Civil Construction Works' },
]

const NAMED_TAB_KEYS = PROJECT_TABS.filter((tab) => tab.key !== 'All' && tab.key !== 'Civil Construction Works').map((tab) => tab.key.toLowerCase())

const getProjectsForTab = (tabKey, allProjects) => {
  if (tabKey === 'All') return allProjects
  if (tabKey === 'Civil Construction Works') {
    return allProjects.filter((project) => !NAMED_TAB_KEYS.includes((project.category || '').toLowerCase()))
  }
  return allProjects.filter((project) => (project.category || '').toLowerCase() === tabKey.toLowerCase())
}

export default function ProjectsPage() {
  const [projectData, setProjectData] = useState(projectOverviewData)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [activeTab, setActiveTab] = useState(PROJECT_TABS[0].key)
  const reduce = useReducedMotion()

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

  const visibleProjects = useMemo(() => getProjectsForTab(activeTab, projectData), [activeTab, projectData])
  const tabsWithCounts = useMemo(
    () => PROJECT_TABS.map((tab) => ({ ...tab, count: loading ? undefined : getProjectsForTab(tab.key, projectData).length })),
    [loading, projectData],
  )

  return (
    <>
      <PageHero title="Projects" description="A portfolio of civil engineering and infrastructure works delivered with technical discipline, operational focus, and quality-led execution." breadcrumb="Projects" image={sitePhotos.conveyorTrench} />

      <section className="bg-white py-16 md:py-20">
        <div className="section-shell">
          <Reveal>
            <SectionHeader
              eyebrow="Project portfolio"
              title="All projects"
              description="Browse the full project record across power, transmission, railway, industrial, and civil construction works."
            />
          </Reveal>

          <TabBar tabs={tabsWithCounts} active={activeTab} onChange={setActiveTab} layoutId="project-tab-pill" />

          {error && <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">{error}</div>}

          {loading ? (
            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {[...Array(2)].map((_, index) => (
                <div key={index} className="animate-pulse rounded-3xl border border-slate-200 bg-slate-100 p-5">
                  <div className="h-6 w-2/3 rounded bg-slate-200" />
                  <div className="mt-3 h-4 w-1/2 rounded bg-slate-200" />
                </div>
              ))}
            </div>
          ) : visibleProjects.length === 0 ? (
            <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
              No projects listed under this tab yet.
            </div>
          ) : (
            <AutoHeight className="mt-6 -mb-4">
              <motion.div
                className="relative grid gap-6 lg:grid-cols-2"
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE_OUT }}
              >
              <AnimatePresence mode="popLayout" initial={false}>
              {visibleProjects.map((project) => (
                <motion.article
                  layout="position"
                  key={project.id ?? project.project_name}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2, ease: 'easeOut' } }}
                  transition={{ duration: 0.35, ease: EASE_OUT, layout: { type: 'spring', stiffness: 320, damping: 34 } }}
                  className="group overflow-hidden rounded-3xl border border-slate-200 bg-concrete p-5 shadow-soft transition-shadow duration-300 hover:shadow-[0_24px_50px_rgba(5,7,11,0.16)]"
                >
                  <div className="relative -mx-5 -mt-5 mb-5 h-52 overflow-hidden bg-obsidian">
                    <img
                      src={projectPhoto(project, p1).src}
                      alt={projectPhoto(project, p1).alt}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      loading="lazy"
                      decoding="async"
                    />
                    <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-obsidian/70 to-transparent" />
                  </div>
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
                  <Link to={`/projects/${project.slug}`} className="group mt-5 inline-flex items-center gap-2 text-sm font-semibold text-navy">
                    View details <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </motion.article>
              ))}
              </AnimatePresence>
              </motion.div>
            </AutoHeight>
          )}
        </div>
      </section>
    </>
  )
}
