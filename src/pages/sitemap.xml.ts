import type { APIRoute } from 'astro'
import { fetchPublic } from '../lib/cms'

const SITE = 'https://www.velorastudio.web.id'
const STATIC_ROUTES = ['/', '/about', '/services', '/pricing', '/portfolio', '/faq', '/contact', '/order']

const toSlug = (text: string) =>
  text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export const GET: APIRoute = async () => {
  const [projects, team] = await Promise.all([
    fetchPublic<Array<{ slug?: string; title: string }>>('projects', []),
    fetchPublic<Array<{ slug?: string; name: string }>>('team', []),
  ])

  const urls = [
    ...STATIC_ROUTES.map((path) => `${SITE}${path}`),
    ...projects.map((p) => `${SITE}/portfolio/${p.slug?.trim() || toSlug(p.title)}`),
    ...team.map((m) => `${SITE}/team/${m.slug?.trim() || toSlug(m.name)}`),
  ]

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Array.from(new Set(urls))
  .map((url) => `  <url><loc>${esc(url)}</loc></url>`)
  .join('\n')}
</urlset>`

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  })
}
