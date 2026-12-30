import { useEffect, useMemo, useRef, useState } from 'react'
import { PROJECTS, type Project } from '../data/projects'

interface ProjectModalCardsProps {
  projects?: Project[]
}

const isExternalUrl = (url?: string) => Boolean(url && /^https?:\/\//i.test(url.trim()))

export default function ProjectModalCards({ projects = PROJECTS }: ProjectModalCardsProps) {
  const [selectedTag, setSelectedTag] = useState<string>('All')
  const [query, setQuery] = useState<string>('')
  const [active, setActive] = useState<Project | null>(null)
  const dialogRef = useRef<HTMLDialogElement | null>(null)
  const sourceRectRef = useRef<DOMRect | null>(null)
  const busyRef = useRef(false)

  const tagOptions = useMemo(() => {
    const seen = new Set<string>()
    for (const p of projects) {
      for (const tag of p.tags) {
        if (tag.trim()) seen.add(tag.trim())
      }
    }
    return ['All', ...Array.from(seen)]
  }, [projects])

  const q = query.trim().toLowerCase()
  const filtered = projects.filter((p) => {
    const matchTag = selectedTag === 'All' || p.tags.includes(selectedTag)
    const matchQuery =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.summary.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q))
    return matchTag && matchQuery
  })

  const getFrames = () => {
    const dialog = dialogRef.current
    const from = sourceRectRef.current
    if (!dialog || !from) return null
    const to = dialog.getBoundingClientRect()
    return [
      {
        transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})`,
        opacity: 0.45,
      },
      { transform: 'none', opacity: 1 },
    ]
  }

  const openQuickView = (project: Project, el: HTMLElement) => {
    sourceRectRef.current = el.getBoundingClientRect()
    setActive(project)
  }

  useEffect(() => {
    const dialog = dialogRef.current
    if (!active || !dialog) return

    dialog.showModal()
    dialog.scrollTop = 0
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const frames = getFrames()
    if (frames) {
      dialog.animate(frames, {
        duration: reduced ? 0 : 420,
        easing: 'cubic-bezier(.2,.8,.2,1)',
      })
    }

    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [active])

  const closeModal = async () => {
    const dialog = dialogRef.current
    if (!dialog || busyRef.current) return
    busyRef.current = true

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const frames = getFrames()
    if (frames && !reduced) {
      await dialog.animate([...frames].reverse(), {
        duration: 320,
        easing: 'cubic-bezier(.2,.8,.2,1)',
      }).finished
    }

    dialog.close()
    document.body.style.overflow = ''
    setActive(null)
    busyRef.current = false
  }

  return (
    <>
      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {tagOptions.map((tag) => {
            const isSelected = selectedTag === tag
            return (
              <button
                key={tag}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedTag(tag)}
                className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                  isSelected
                    ? 'border-[#171717] bg-[#171717] text-white'
                    : 'border-[#E8E8E8] bg-white text-[#171717]/70 hover:border-[#171717] hover:text-[#171717]'
                }`}
              >
                {tag}
              </button>
            )
          })}
        </div>

        <div className="relative w-full sm:w-64">
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#171717]/45"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects..."
            aria-label="Search projects"
            className="w-full rounded-full border border-[#E8E8E8] bg-white py-2 pr-4 pl-10 text-sm text-[#171717] outline-none placeholder:text-[#171717]/40 focus:border-[#171717]"
          />
        </div>
      </div>

      {filtered.length === 0 && (
        <p className="mt-10 text-sm text-[#171717]/60">
          No projects matched your search. Try a different keyword or filter.
        </p>
      )}

      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <article key={project.slug} className="group flex flex-col">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-[#E8E8E8] bg-[#EDF2F4]">
              <a href={`/portfolio/${project.slug}`} className="block h-full w-full no-underline">
                <img
                  src={project.image || '/brand/project-fallback.svg'}
                  alt={project.title}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.onerror = null
                    e.currentTarget.src = '/brand/project-fallback.svg'
                  }}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </a>
              <button
                type="button"
                onClick={(e) => openQuickView(project, e.currentTarget.closest('article')!)}
                aria-label={`Quick view ${project.title}`}
                title="Quick view"
                className="absolute top-3 right-3 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white text-[#171717] shadow-sm transition-transform duration-200 hover:scale-110"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </button>
            </div>

            <h2 className="mt-4 font-sans text-xl font-bold tracking-tight text-[#171717]">
              <a
                href={`/portfolio/${project.slug}`}
                className="no-underline hover:underline underline-offset-4"
              >
                {project.title}
              </a>
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-[#171717]/70">
              {project.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded border border-[#E8E8E8] bg-[#EDF2F4]/70 px-2.5 py-1 text-xs font-medium text-[#171717]/80"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-4">
              {isExternalUrl(project.url) ? (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#171717] underline decoration-1 underline-offset-4 hover:text-[#D90429]"
                >
                  Visit website ↗
                </a>
              ) : (
                <a
                  href={`/portfolio/${project.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#171717] underline decoration-1 underline-offset-4 hover:text-[#D90429]"
                >
                  View case study →
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="modal-project-title"
        onCancel={(e) => {
          e.preventDefault()
          closeModal()
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            closeModal()
          }
        }}
        className="m-auto w-[min(768px,calc(100%-24px))] max-h-[calc(100%-32px)] origin-top-left overflow-y-auto rounded-3xl border border-[#E8E8E8] bg-white p-2 text-black shadow-2xl backdrop:bg-black/45 backdrop:backdrop-blur-sm"
      >
        {active && (
          <div>
            <div className="relative aspect-[16/8] w-full overflow-hidden rounded-2xl bg-[#EDF2F4]">
              <img
                src={active.image || '/brand/project-fallback.svg'}
                alt={active.title}
                onError={(e) => {
                  e.currentTarget.onerror = null
                  e.currentTarget.src = '/brand/project-fallback.svg'
                }}
                className="h-full w-full object-cover"
              />
              <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5">
                {active.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#171717] backdrop-blur-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-5 sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <h2
                  id="modal-project-title"
                  className="text-3xl tracking-tight sm:text-4xl"
                >
                  {active.title}
                </h2>
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close"
                  className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#E8E8E8] bg-neutral-50 text-xl font-light leading-none text-black hover:border-black"
                >
                  ×
                </button>
              </div>

              <p className="mt-3 text-base leading-relaxed text-neutral-600">
                {active.description}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={`/portfolio/${active.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-black px-6 py-2.5 text-sm font-bold text-white no-underline hover:bg-neutral-800"
                >
                  View detail page →
                </a>
                {isExternalUrl(active.url) && (
                  <a
                    href={active.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E8E8] px-5 py-2.5 text-sm font-semibold no-underline hover:border-black"
                  >
                    Visit website ↗
                  </a>
                )}
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  )
}
