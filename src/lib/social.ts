export type SocialPlatform =
  | 'github'
  | 'linkedin'
  | 'dribbble'
  | 'behance'
  | 'instagram'
  | 'x'
  | 'youtube'
  | 'figma'
  | 'mail'
  | 'globe'

export function detectSocialPlatform(rawUrl: string, rawLabel = ''): SocialPlatform {
  const url = rawUrl.trim().toLowerCase()
  const label = rawLabel.trim().toLowerCase()

  if (url.startsWith('mailto:') || (!url.includes('/') && url.includes('@'))) {
    return 'mail'
  }

  let host = ''
  try {
    const normalized = url.startsWith('http://') || url.startsWith('https://') ? url : `https://${url}`
    host = new URL(normalized).hostname.replace(/^www\./, '')
  } catch {
    host = url
  }

  const check = (domains: string[], keywords: string[]) =>
    domains.some((d) => host === d || host.endsWith(`.${d}`)) ||
    keywords.some((k) => label === k || label.includes(k))

  if (check(['github.com'], ['github'])) return 'github'
  if (check(['linkedin.com'], ['linkedin'])) return 'linkedin'
  if (check(['dribbble.com'], ['dribbble'])) return 'dribbble'
  if (check(['behance.net'], ['behance'])) return 'behance'
  if (check(['instagram.com'], ['instagram'])) return 'instagram'
  if (check(['x.com', 'twitter.com'], ['twitter', 'x / twitter'])) return 'x'
  if (check(['youtube.com', 'youtu.be'], ['youtube'])) return 'youtube'
  if (check(['figma.com'], ['figma'])) return 'figma'
  if (label === 'email' || label === 'mail') return 'mail'

  return 'globe'
}

export function normalizeLinkHref(rawUrl: string): string {
  const trimmed = rawUrl.trim()
  if (!trimmed) return '#'
  const lower = trimmed.toLowerCase()
  if (
    lower.startsWith('javascript:') ||
    lower.startsWith('data:') ||
    lower.startsWith('vbscript:') ||
    lower.startsWith('file:')
  ) {
    return '#'
  }
  if (
    lower.startsWith('https://') ||
    lower.startsWith('http://') ||
    lower.startsWith('mailto:')
  ) {
    return trimmed
  }
  if (trimmed.includes('@') && !trimmed.includes('/') && !trimmed.includes(':')) {
    return `mailto:${trimmed}`
  }
  if (/^[a-z][a-z0-9+.-]*:/i.test(trimmed)) {
    return '#'
  }
  return `https://${trimmed}`
}

export function formatLinkHandle(rawUrl: string): string {
  return rawUrl
    .trim()
    .replace(/^mailto:/i, '')
    .replace(/^https?:\/\/(www\.)?/i, '')
    .replace(/\/$/, '')
}

export function parseTeamLinks(raw?: string) {
  if (!raw) return []
  const delimiter = raw.includes('|') ? '|' : ','
  return raw
    .split(delimiter)
    .map((entry) => entry.trim())
    .filter(Boolean)
    .map((entry) => {
      const idx = entry.indexOf(':')
      if (
        idx > 0 &&
        !entry.startsWith('http://') &&
        !entry.startsWith('https://') &&
        !entry.startsWith('mailto:')
      ) {
        const label = entry.slice(0, idx).trim()
        const rawUrl = entry.slice(idx + 1).trim()
        return {
          label,
          handle: formatLinkHandle(rawUrl),
          url: normalizeLinkHref(rawUrl),
        }
      }
      return {
        label: formatLinkHandle(entry).split('/')[0] || entry,
        handle: formatLinkHandle(entry),
        url: normalizeLinkHref(entry),
      }
    })
}
