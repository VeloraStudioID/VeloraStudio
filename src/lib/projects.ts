import { PROJECTS, type Project } from '../data/projects'
import { fetchPublic } from './cms'

export interface ApiProject {
  id: number
  title: string
  slug?: string
  tags: string
  summary: string
  image: string
  live_url?: string
  gallery?: string[]
  featured?: boolean
  status?: string
  client?: string
  industry?: string
  year?: string
  duration?: string
  overview?: string
  challenge?: string
  solution?: string
  results?: string
}

export const toProjectSlug = (title: string) =>
  title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export const parseProjectResults = (raw?: string) => {
  if (!raw?.trim()) return null
  const lines = raw
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => {
      const idx = l.indexOf('|')
      if (idx === -1) return { value: l, label: '' }
      return { value: l.slice(0, idx).trim(), label: l.slice(idx + 1).trim() }
    })
  return lines.length > 0 ? lines : null
}

export async function fetchAllProjects(): Promise<Project[]> {
  const apiProjects = await fetchPublic<ApiProject[]>('projects', [])
  if (apiProjects.length === 0) return PROJECTS

  return apiProjects.map((p) => {
    const s = p.slug?.trim() || toProjectSlug(p.title)
    const base = PROJECTS.find((item) => item.slug === s)
    const customResults = parseProjectResults(p.results)
    const cleanImage = p.image?.replace(/\s+/g, '') || ''
    const cleanLiveUrl = p.live_url?.trim() || ''
    const cleanGallery = Array.isArray(p.gallery)
      ? p.gallery.map((u) => String(u).replace(/\s+/g, '')).filter(Boolean)
      : []
    const tags = p.tags
      ? p.tags.split(',').map((t) => t.trim()).filter(Boolean)
      : base?.tags || ['Project']

    if (base) {
      return {
        ...base,
        slug: s,
        title: p.title,
        tags,
        summary: p.summary || base.summary,
        image: cleanImage || base.image,
        gallery: cleanGallery.length > 0 ? cleanGallery : base.gallery,
        url: cleanLiveUrl || base.url,
        client: p.client || base.client,
        industry: p.industry || base.industry,
        duration: p.duration || base.duration,
        year: p.year || base.year,
        description: p.overview || base.description,
        background: p.challenge || base.background,
        solution: p.solution?.trim() || base.solution,
        results: customResults || base.results,
      }
    }

    return {
      slug: s,
      title: p.title,
      tags,
      summary: p.summary || 'Custom digital product crafted by Velora Studio.',
      description: p.overview || p.summary || 'Custom digital product crafted by Velora Studio.',
      background: p.challenge || 'Built around clarity, performance, and practical business outcomes.',
      solution: p.solution?.trim() || undefined,
      client: p.client || p.title,
      industry: p.industry || 'Digital Product',
      duration: p.duration || '2–4 weeks',
      year: p.year || '2026',
      role: 'Design & Development',
      tone: 'bg-[#EDF2F4] text-[#171717]',
      url: cleanLiveUrl,
      image: cleanImage || '/brand/project-fallback.svg',
      gallery: cleanGallery,
      results: customResults || [
        { value: 'Fast', label: 'Optimized load speed and smooth UX' },
        { value: 'Responsive', label: 'Tailored across desktop and mobile' },
        { value: 'Scalable', label: 'Clean architecture ready to grow' },
        { value: 'Handover', label: 'Launch support and documentation' },
      ],
      quote: {
        text: 'Clean design, clear communication, and delivered smoothly from concept to launch.',
        author: p.client || p.title,
        title: 'Velora Studio Client',
      },
    }
  })
}
