import type { APIRoute } from 'astro'

export const prerender = false

const getApiOrigin = (): string => {
  const raw =
    (typeof process !== 'undefined' && (process.env?.CMS_API_URL || process.env?.PUBLIC_API_URL)) ||
    import.meta.env.CMS_API_URL ||
    import.meta.env.PUBLIC_API_URL ||
    ''
  return raw.replace(/\/api\/public\/?$/, '').replace(/\/+$/, '')
}

const FORWARD_REQ_HEADERS = [
  'content-type',
  'accept',
  'origin',
  'referer',
  'user-agent',
  'x-forwarded-for',
  'x-real-ip',
  'x-vercel-forwarded-for',
]

const FORWARD_RES_HEADERS = [
  'content-type',
  'cache-control',
]

const proxy: APIRoute = async ({ params, request, url }) => {
  const origin = getApiOrigin()
  if (!origin) {
    return new Response(JSON.stringify({ error: 'API proxy not configured' }), {
      status: 500,
      headers: { 'content-type': 'application/json' },
    })
  }

  const path = params.path || ''
  const target = `${origin}/api/${path}${url.search}`

  const headers = new Headers()
  for (const key of FORWARD_REQ_HEADERS) {
    const val = request.headers.get(key)
    if (val) headers.set(key, val)
  }

  const init: RequestInit = {
    method: request.method,
    headers,
  }

  if (request.method !== 'GET' && request.method !== 'HEAD') {
    init.body = await request.arrayBuffer()
  }

  try {
    const upstream = await fetch(target, init)
    const resHeaders = new Headers()
    for (const key of FORWARD_RES_HEADERS) {
      const val = upstream.headers.get(key)
      if (val) resHeaders.set(key, val)
    }
    return new Response(upstream.body, {
      status: upstream.status,
      headers: resHeaders,
    })
  } catch {
    return new Response(JSON.stringify({ error: 'Upstream API unavailable' }), {
      status: 502,
      headers: { 'content-type': 'application/json' },
    })
  }
}

export const ALL: APIRoute = proxy
