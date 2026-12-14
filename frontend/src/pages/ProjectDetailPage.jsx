import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, CalendarRange, HardHat, MapPin, Users } from 'lucide-react'
import PageHero from '../components/PageHero'
import p1 from '../assets/projects/p1 (1).jpg'
import { fetchProjectBySlug } from '../lib/supabase'
import { projectOverviewData } from '../data/siteContent'
import { projectPhoto } from '../data/sitePhotos'
import { ClipReveal, Reveal, SettleImage, Stagger, StaggerItem } from '../components/motion/Reveal'

export default function ProjectDetailPage() {
  const { slug } = useParams()
  const [project, setProject] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const defaultProjectImage = projectOverviewData[0]?.image_url || projectOverviewData[0]?.image || p1

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      const { data, error: supabaseError } = await fetchProjectBySlug(slug)
      const canonicalProject = projectOverviewData.find((item) => item.slug === slug)

      if (supabaseError && (!Array.isArray(data) || data.length === 0)) {
        setError('Supabase is temporarily unavailable. Showing the nearest local project reference.')
        setProject(canonicalProject || projectOverviewData[0])
      } else if (canonicalProject) {
        setProject({
          ...data,
          ...canonicalProject,
          image: canonicalProject.image || canonicalProject.image_url || data?.image || data?.image_url || defaultProjectImage,
          image_url: canonicalProject.image || canonicalProject.image_url || data?.image || data?.image_url || defaultProjectImage,
          slug: canonicalProject.slug,
          project_name: canonicalProject.project_name,
        })
      } else {
        setProject(data || canonicalProject || null)
      }

      setLoading(false)
    }

    load()
  }, [slug])

  if (loading) {
    return (
      <div className="section-shell pb-20 pt-36">
        <div className="animate-pulse rounded-3xl border border-slate-200 bg-slate-100 p-8">
          <div className="h-12 w-1/3 rounded bg-slate-200" />
          <div className="mt-6 h-72 rounded-2xl bg-slate-200" />
        </div>
      </div>
    )
  }

  if (!project) {
    return (
      <div className="section-shell pb-20 pt-36 text-center">
        <h1 className="text-3xl font-black text-navy">Project not found</h1>
        <Link to="/projects" className="mt-6 inline-flex items-center gap-2 rounded-md bg-navy px-5 py-3 text-sm font-semibold text-white">
          <ArrowLeft size={16} /> Back to projects
        </Link>
      </div>
    )
  }

  return (
    <>
      <PageHero title={project.project_name || project.title} description={project.scope_of_work || project.description} breadcrumb="Projects" image={projectPhoto(project, defaultProjectImage)} />

      <section className="section-shell py-16 md:py-20">
        {error && <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">{error}</div>}

        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <ClipReveal className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft">
            <SettleImage
              src={projectPhoto(project, defaultProjectImage).src}
              alt={projectPhoto(project, defaultProjectImage).alt}
              className="h-[420px] w-full object-cover"
              decoding="async"
            />
          </ClipReveal>

          <Reveal className="space-y-6 rounded-3xl border border-slate-200 bg-white p-7 shadow-soft" delay={0.1}>
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-sand px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-navy">{project.is_ongoing ? 'Ongoing' : 'Completed'}</span>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600">{project.category || 'Infrastructure'}</span>
            </div>

            <Stagger className="space-y-3 text-sm text-slate-600" stagger={0.08} delay={0.2}>
              <StaggerItem className="flex items-center gap-3" y={0} x={-8}><Users size={18} className="text-sand" /> <span><strong className="text-navy">Client:</strong> {project.client_name || 'Project Client'}</span></StaggerItem>
              <StaggerItem className="flex items-center gap-3" y={0} x={-8}><HardHat size={18} className="text-sand" /> <span><strong className="text-navy">Project:</strong> {project.project || project.location || 'India'}</span></StaggerItem>
              <StaggerItem className="flex items-center gap-3" y={0} x={-8}><MapPin size={18} className="text-sand" /> <span><strong className="text-navy">Location:</strong> {project.location || 'India'}</span></StaggerItem>
              <StaggerItem className="flex items-center gap-3" y={0} x={-8}><CalendarRange size={18} className="text-sand" /> <span><strong className="text-navy">Year:</strong> {project.year || 'N/A'}</span></StaggerItem>
            </Stagger>
          </Reveal>
        </div>

        <Stagger className="mt-12 grid gap-8 lg:grid-cols-2" stagger={0.1}>
          <StaggerItem className="rounded-3xl border border-slate-200 bg-white p-7 shadow-soft">
            <h3 className="text-2xl font-black text-navy">Scope of work</h3>
            <p className="mt-4 text-base leading-8 text-slate-600">{project.scope_of_work || project.description}</p>
          </StaggerItem>

          <StaggerItem className="rounded-3xl border border-slate-200 bg-white p-7 shadow-soft">
            <h3 className="text-2xl font-black text-navy">Project overview</h3>
            <p className="mt-4 text-base leading-8 text-slate-600">{project.description || project.scope_of_work}</p>
          </StaggerItem>
        </Stagger>

        <div className="mt-10 flex justify-start">
          <Link to="/projects" className="group inline-flex items-center gap-2 rounded-md border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-navy transition hover:border-slate-300 active:scale-[0.97]">
            <ArrowLeft size={16} className="transition-transform duration-300 group-hover:-translate-x-1" /> Back to all projects
          </Link>
        </div>
      </section>
    </>
  )
}
