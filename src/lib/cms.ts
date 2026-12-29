const API_BASE = import.meta.env.PUBLIC_API_URL || 'http://127.0.0.1:8787/api/public'

export async function fetchPublic<T>(resource: string, fallback: T): Promise<T> {
  try {
    const res = await fetch(`${API_BASE}/${resource}`)
    if (!res.ok) return fallback
    const data = (await res.json()) as T
    if (Array.isArray(data) && data.length === 0) return fallback
    return data
  } catch {
    return fallback
  }
}
