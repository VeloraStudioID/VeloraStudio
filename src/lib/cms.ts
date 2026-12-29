const API_BASE =
  (typeof process !== 'undefined' && process.env?.PUBLIC_API_URL) ||
  import.meta.env.PUBLIC_API_URL ||
  'https://453ae91e9261f6320218bf9b7bca2a1ea1f21ac7525ee63571c00f025e11c88.vercel.app/api/public'

export async function fetchPublic<T>(resource: string, fallback: T): Promise<T> {
  try {
    const res = await fetch(`${API_BASE}/${resource}`, { cache: 'no-store' })
    if (!res.ok) return fallback
    const data = (await res.json()) as T
    if (Array.isArray(data) && data.length === 0) return fallback
    return data
  } catch {
    return fallback
  }
}
