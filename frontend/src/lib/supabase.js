import { createClient } from '@supabase/supabase-js'
import p1 from '../assets/projects/p1 (1).jpg'
import { projectImageMap, projectOverviewData } from '../data/siteContent'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const hasSupabaseConfig = Boolean(supabaseUrl && supabaseAnonKey)

const globalSupabaseClientKey = '__ADVIK_SUPABASE_CLIENT__'

const singletonSupabaseClient = globalThis[globalSupabaseClientKey] ||
  (hasSupabaseConfig
    ? createClient(supabaseUrl, supabaseAnonKey, {
        auth: {
          persistSession: false,
        },
      })
    : null)

if (singletonSupabaseClient) {
  globalThis[globalSupabaseClientKey] = singletonSupabaseClient
}

export const supabase = singletonSupabaseClient

const canonicalProjectLookup = Object.fromEntries(projectOverviewData.map((project) => [project.slug, project]))
const canonicalProjectIdLookup = Object.fromEntries(projectOverviewData.map((project) => [project.id, project]))

function resolveLocalProjectImage(project) {
  const projectSlug = String(project.slug || project.id || project.project_name || '').trim().toLowerCase()
  const projectId = String(project.id || '').trim()
  const projectName = String(project.project_name || project.title || '').trim()

  const directLocalImage = projectImageMap[project.id] || projectImageMap[project.slug] || projectImageMap[projectSlug]
  if (directLocalImage) {
    return directLocalImage
  }

  const matchBySlug = canonicalProjectLookup[projectSlug]
  if (matchBySlug?.image || matchBySlug?.image_url) {
    return matchBySlug.image || matchBySlug.image_url
  }

  const matchById = canonicalProjectIdLookup[projectId]
  if (matchById?.image || matchById?.image_url) {
    return matchById.image || matchById.image_url
  }

  const matchByName = projectOverviewData.find(
    (item) => (item.project_name || item.title || '').toLowerCase() === projectName.toLowerCase(),
  )

  return matchByName?.image || matchByName?.image_url || project.image || project.image_url || p1
}

function normalizeProject(project) {
  const publicProject = { ...project }
  delete publicProject.project_value
  delete publicProject.executed_value
  delete publicProject.value
  const title = publicProject.project_name || publicProject.title || 'Infrastructure Project'
  const slug = publicProject.slug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
  const resolvedImage = resolveLocalProjectImage({ ...publicProject, slug, project_name: title })

  return {
    ...publicProject,
    id: publicProject.id ?? slug,
    title,
    slug,
    client_name: publicProject.client_name || publicProject.client || 'Project Client',
    project_name: title,
    scope_of_work: publicProject.scope_of_work || publicProject.scope || publicProject.summary || '',
    location: publicProject.location || 'India',
    year: publicProject.year || 'N/A',
    description: publicProject.description || publicProject.summary || '',
    category: publicProject.category || 'Infrastructure',
    is_featured: Boolean(publicProject.is_featured),
    is_ongoing: Boolean(publicProject.is_ongoing),
    image: resolvedImage,
    image_url: resolvedImage,
  }
}

export async function fetchSupabaseTable(tableName, select = '*') {
  if (!supabase) {
    return { data: [], error: 'Supabase is not configured.' }
  }

  const { data, error } = await supabase.from(tableName).select(select)

  if (error) {
    return { data: [], error: error.message }
  }

  return { data: data ?? [], error: null }
}

export async function fetchCompanyInfo() {
  const { data, error } = await fetchSupabaseTable('company_info', '*')

  if (error) {
    return { data: [], error }
  }

  return { data: data ?? [], error: null }
}

export async function fetchActiveServices() {
  const { data, error } = await fetchSupabaseTable('services', '*')

  if (error) {
    return { data: [], error }
  }

  const services = (data ?? []).filter((item) => item.is_active !== false)
  return { data: services, error: null }
}

export async function fetchPublishedProjects() {
  console.log('PROJECT FETCH START')

  if (!supabase) {
    console.log('PROJECT FETCH RESULT', { count: 0, error: 'Supabase is not configured.' })
    return { data: projectOverviewData, error: 'Supabase is not configured.' }
  }

  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('is_active', true)
    .order('created_at', { ascending: true })

  console.log('PROJECT FETCH RESULT', {
    count: data?.length ?? 0,
    error: error?.message ?? null,
  })
  console.log('PROJECT DATA', data)

  if (error) {
    console.error('Supabase projects load failed:', { table: 'projects', message: error.message })
    return { data: projectOverviewData, error: error.message }
  }

  if (!Array.isArray(data) || data.length === 0) {
    return { data: projectOverviewData, error: 'No usable project records returned from Supabase.' }
  }

  const normalizedProjects = data
    .filter((item) => item.is_active !== false)
    .map(normalizeProject)
    .filter((project, index, projects) => {
      const projectKey = String(project.slug || project.id).trim().toLowerCase()
      return projects.findIndex((item) => String(item.slug || item.id).trim().toLowerCase() === projectKey) === index
    })

  const projectsBySlug = new Map(normalizedProjects.map((project) => [String(project.slug).trim().toLowerCase(), project]))
  const approvedProjects = projectOverviewData.map((canonicalProject) => {
    const projectKey = String(canonicalProject.slug).trim().toLowerCase()
    return { ...projectsBySlug.get(projectKey), ...canonicalProject }
  })

  return { data: approvedProjects, error: null }
}

export async function fetchProjectBySlug(slug) {
  const { data, error } = await fetchPublishedProjects()

  if (error && (!Array.isArray(data) || data.length === 0)) {
    return { data: null, error }
  }

  const project = (data ?? []).find((item) => item.slug === slug)
  return { data: project ?? null, error: null }
}

export async function fetchGalleryItems() {
  const { data, error } = await fetchSupabaseTable('gallery', '*')

  if (error) {
    return { data: [], error }
  }

  return {
    data: (data ?? []).filter((item) => item.is_active !== false).sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0)),
    error: null,
  }
}

export async function fetchEquipmentItems() {
  const { data, error } = await fetchSupabaseTable('equipment', '*')

  if (error) {
    return { data: [], error }
  }

  return {
    data: (data ?? []).filter((item) => item.is_active !== false).map((item) => ({
      ...item,
      category: item.category || 'Plant & Machinery',
      name: item.name || item.item_name || 'Equipment',
      quantity: item.quantity || item.qty || 'N/A',
      icon: item.icon || 'Factory',
    })),
    error: null,
  }
}

export async function submitContactForm(payload) {
  if (!payload || !payload.name || !payload.email || !payload.message) {
    return {
      ok: false,
      message: 'Please complete the required contact details before submitting the form.',
    }
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
    return {
      ok: false,
      message: 'Please enter a valid email address.',
    }
  }

  if (!supabase) {
    return {
      ok: true,
      message:
        'Thank you for your inquiry. Your message has been prepared successfully and can be submitted once Supabase is connected.',
    }
  }

  const { error } = await supabase.from('contact_submissions').insert([
    {
      name: String(payload.name).trim(),
      email: String(payload.email).trim(),
      phone: String(payload.phone || '').trim(),
      company: String(payload.company || '').trim(),
      message: String(payload.message).trim(),
    },
  ])

  if (error) {
    return {
      ok: false,
      message: error.message || 'We were unable to send your message right now.',
    }
  }

  return {
    ok: true,
    message: 'Thank you for contacting Adhvik Infra Projects Pvt Ltd. Our team will get back to you shortly.',
  }
}
