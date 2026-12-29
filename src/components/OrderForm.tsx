import { useState, type FormEvent } from 'react'

const PROJECT_TYPES = ['Web Development', 'Mobile App', 'Desktop Software', 'UI/UX Design', 'Not sure yet']
const TIMELINES = ['ASAP', '2–4 weeks', '1–2 months', 'Flexible']

export default function OrderForm() {
  const [projectType, setProjectType] = useState('')
  const [timeline, setTimeline] = useState('')
  const [cerita, setCerita] = useState('')
  const [nama, setNama] = useState('')
  const [wa, setWa] = useState('')
  const [website, setWebsite] = useState('')
  const [pesan, setPesan] = useState('')
  const [errorMsg, setErrorMsg] = useState('')
  const [sibuk, setSibuk] = useState(false)

  async function kirim(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSibuk(true)
    setPesan('')
    setErrorMsg('')

    const extra = [
      projectType ? `Type: ${projectType}` : '',
      timeline ? `Timeline: ${timeline}` : '',
    ]
      .filter(Boolean)
      .join(' | ')
    const fullCerita = extra ? `[${extra}]\n${cerita}` : cerita

    try {
      const r = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          paket: 'konsultasi',
          nama,
          wa,
          cerita: fullCerita,
          project_type: projectType || 'Free Consultation',
          timeline: timeline || '',
          website,
        }),
      })
      const data = await r.json().catch(() => ({}))
      if (!r.ok) {
        throw new Error(data.error || 'Failed to submit your request.')
      }
      setNama('')
      setWa('')
      setCerita('')
      setWebsite('')
      setProjectType('')
      setTimeline('')
      setPesan(
        `Request ${data.ref || `#${data.id}`} received! We will contact you on WhatsApp shortly for your free consultation.`
      )
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Failed to submit your request. Please check your entries and try again.'
      )
    } finally {
      setSibuk(false)
    }
  }

  return (
    <div className="w-full rounded-3xl border border-[#E8E8E8] bg-white p-6 shadow-sm sm:p-10">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[#E8E8E8] pb-6">
        <div>
          <span className="inline-flex items-center rounded-full bg-[#1F7A50]/10 px-3 py-1 text-xs font-bold text-[#1F7A50]">
            Free Consultation
          </span>
          <h2 className="mt-2 font-sans text-2xl font-bold text-[#171717]">
            Book a consultation
          </h2>
          <p className="mt-1 text-sm text-[#171717]/65">
            Every project is unique — tell us what you need and we’ll talk it through first. No upfront pricing.
          </p>
        </div>
      </div>

      <form onSubmit={kirim} className="space-y-6">
        <div>
          <label className="mb-2.5 block text-sm font-semibold text-[#171717]">
            What are you building? <span className="font-normal text-[#171717]/45">(optional)</span>
          </label>
          <div className="flex flex-wrap gap-2">
            {PROJECT_TYPES.map((item) => {
              const active = projectType === item
              return (
                <button
                  key={item}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setProjectType(active ? '' : item)}
                  className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? 'border-[#171717] bg-[#171717] text-white'
                      : 'border-[#E8E8E8] bg-[#EDF2F4]/60 text-[#171717]/80 hover:border-[#171717]'
                  }`}
                >
                  {item}
                </button>
              )
            })}
          </div>
        </div>

        <div>
          <label className="mb-2.5 block text-sm font-semibold text-[#171717]">
            Target timeline <span className="font-normal text-[#171717]/45">(optional)</span>
          </label>
          <div className="flex flex-wrap gap-2">
            {TIMELINES.map((item) => {
              const active = timeline === item
              return (
                <button
                  key={item}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setTimeline(active ? '' : item)}
                  className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? 'border-[#171717] bg-[#171717] text-white'
                      : 'border-[#E8E8E8] bg-[#EDF2F4]/60 text-[#171717]/80 hover:border-[#171717]'
                  }`}
                >
                  {item}
                </button>
              )
            })}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="order-nama" className="mb-2 block text-sm font-semibold text-[#171717]">
              Your name
            </label>
            <input
              id="order-nama"
              type="text"
              required
              minLength={2}
              maxLength={80}
              autoComplete="name"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              placeholder="e.g. Budi Santoso"
              className="w-full rounded-xl border border-[#E8E8E8] bg-[#EDF2F4]/40 px-4 py-3 text-sm text-[#171717] outline-none transition-colors focus:border-[#171717] focus:bg-white"
            />
          </div>
          <div>
            <label htmlFor="order-wa" className="mb-2 block text-sm font-semibold text-[#171717]">
              WhatsApp number
            </label>
            <input
              id="order-wa"
              type="tel"
              inputMode="tel"
              required
              maxLength={18}
              autoComplete="tel"
              value={wa}
              onChange={(e) => setWa(e.target.value)}
              placeholder="e.g. 0812-3456-7890"
              className="w-full rounded-xl border border-[#E8E8E8] bg-[#EDF2F4]/40 px-4 py-3 text-sm text-[#171717] outline-none transition-colors focus:border-[#171717] focus:bg-white"
            />
          </div>
        </div>

        <div>
          <label htmlFor="order-cerita" className="mb-2 block text-sm font-semibold text-[#171717]">
            Tell us about your project
          </label>
          <textarea
            id="order-cerita"
            required
            minLength={5}
            maxLength={1800}
            rows={4}
            value={cerita}
            onChange={(e) => setCerita(e.target.value)}
            placeholder="Share your goals, ideas, or any questions you have — we'll help shape the plan during our free consultation."
            className="w-full rounded-xl border border-[#E8E8E8] bg-[#EDF2F4]/40 px-4 py-3 text-sm text-[#171717] outline-none transition-colors focus:border-[#171717] focus:bg-white"
          />
        </div>

        <div className="sr-only" aria-hidden="true">
          <label htmlFor="order-website">Leave this field empty</label>
          <input
            id="order-website"
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        {errorMsg && (
          <div role="alert" className="rounded-xl border border-[#D90429]/25 bg-[#D90429]/5 px-4 py-3 text-sm font-medium text-[#D90429]">
            {errorMsg}
          </div>
        )}

        {pesan && (
          <div role="status" className="rounded-xl border border-[#1F7A50]/25 bg-[#1F7A50]/10 px-4 py-3 text-sm font-medium text-[#1F7A50]">
            {pesan}
          </div>
        )}

        <button
          type="submit"
          disabled={sibuk}
          className="w-full cursor-pointer rounded-full bg-[#D90429] px-7 py-4 text-sm font-bold text-white transition-colors hover:bg-[#171717] disabled:opacity-60"
        >
          {sibuk ? 'Sending...' : 'Book Free Consultation →'}
        </button>
      </form>
    </div>
  )
}
