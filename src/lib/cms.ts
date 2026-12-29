const API_BASE =
  (typeof process !== 'undefined' && process.env?.PUBLIC_API_URL) ||
  import.meta.env.PUBLIC_API_URL ||
  'https://453ae91e9261f6320218bf9b7bca2a1ea1f21ac7525ee63571c00f025e11c88.vercel.app/api/public'

export interface PublicSettings {
  hero_title?: string
  hero_subtitle?: string
  ribbon_text?: string
  projects_count_label?: string
  contact_email?: string
  contact_wa?: string
  location?: string
  contact_person_name?: string
  contact_person_photo?: string
  instagram_url?: string
  linkedin_url?: string
  twitter_url?: string
  github_url?: string
  meta_title?: string
  meta_description?: string
  og_image?: string
}

export async function fetchPublic<T>(resource: string, fallback: T): Promise<T> {
  try {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 3500)
    try {
      const res = await fetch(`${API_BASE}/${resource}`, {
        signal: controller.signal,
      })
      if (!res.ok) return fallback
      const data = (await res.json()) as T
      if (Array.isArray(data) && data.length === 0) return fallback
      return data
    } finally {
      clearTimeout(timer)
    }
  } catch {
    return fallback
  }
}

export async function fetchSettings(locals?: { settings?: Record<string, string | undefined> }): Promise<PublicSettings> {
  if (locals?.settings) {
    return locals.settings as PublicSettings
  }
  const data = await fetchPublic<PublicSettings>('settings', {})
  if (locals) {
    locals.settings = data as Record<string, string | undefined>
  }
  return data
}
