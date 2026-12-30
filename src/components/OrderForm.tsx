import { useState, type FormEvent } from 'react'

const PROJECT_TYPES = ['Web Development', 'Mobile App', 'Desktop Software', 'UI/UX Design', 'Not sure yet']
const TIMELINES = ['ASAP', '2–4 weeks', '1–2 months', 'Flexible']

const COUNTRY_CODES = [
  { code: '+62', label: 'ID +62', name: 'Indonesia' },
  { code: '+65', label: 'SG +65', name: 'Singapore' },
  { code: '+60', label: 'MY +60', name: 'Malaysia' },
  { code: '+61', label: 'AU +61', name: 'Australia' },
  { code: '+1', label: 'US +1', name: 'United States / Canada' },
  { code: '+44', label: 'UK +44', name: 'United Kingdom' },
  { code: '+81', label: 'JP +81', name: 'Japan' },
  { code: '+82', label: 'KR +82', name: 'South Korea' },
  { code: '+91', label: 'IN +91', name: 'India' },
  { code: '+49', label: 'DE +49', name: 'Germany' },
  { code: '+31', label: 'NL +31', name: 'Netherlands' },
  { code: '+971', label: 'AE +971', name: 'UAE' },
] as const

type FieldErrors = {
  nama?: string
  wa?: string
  cerita?: string
}

function formatPhoneWithDash(raw: string): string {
  const digits = raw.replace(/\D/g, '').replace(/^0+/, '').slice(0, 12)
  if (digits.length <= 3) return digits
  if (digits.length <= 7) return `${digits.slice(0, 3)}-${digits.slice(3)}`
  return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`
}

export default function OrderForm() {
  const [projectType, setProjectType] = useState('')
  const [timeline, setTimeline] = useState('')
  const [cerita, setCerita] = useState('')
  const [nama, setNama] = useState('')
  const [countryCode, setCountryCode] = useState('+62')
  const [waLocal, setWaLocal] = useState('')
  const [website, setWebsite] = useState('')
  const [pesan, setPesan] = useState('')
  const [errorMsg, setErrorMsg] = useState('')
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
  const [sibuk, setSibuk] = useState(false)

  const clearFieldError = (field: keyof FieldErrors) => {
    setFieldErrors((prev) => {
      if (!prev[field]) return prev
      const next = { ...prev }
      delete next[field]
      return next
    })
  }

  function validate(): FieldErrors {
    const errs: FieldErrors = {}
    const cleanName = nama.trim()
    const waDigits = waLocal.replace(/\D/g, '')
    const fullWa = `${countryCode} ${waLocal}`.trim()
    const cleanCerita = cerita.trim()

    if (cleanName.length < 2) {
      errs.nama = 'Please enter your name (at least 2 characters).'
    } else if (cleanName.length > 80) {
      errs.nama = 'Name must be 80 characters or fewer.'
    }

    if (waDigits.length < 8) {
      errs.wa = 'Please enter a valid WhatsApp number (at least 8 digits).'
    } else if (fullWa.length > 18 || !/^[0-9+ -]{9,18}$/.test(fullWa)) {
      errs.wa = 'WhatsApp number is too long or contains invalid characters.'
    }

    if (cleanCerita.length < 5) {
      errs.cerita = 'Please share a brief description (at least 5 characters).'
    } else if (cleanCerita.length > 1800) {
      errs.cerita = 'Description must be 1,800 characters or fewer.'
    }

    return errs
  }

  async function kirim(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setPesan('')
    setErrorMsg('')

    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setFieldErrors(errs)
      return
    }
    setFieldErrors({})
    setSibuk(true)

    const fullWa = `${countryCode} ${waLocal}`.trim()
    const extra = [
      projectType ? `Type: ${projectType}` : '',
      timeline ? `Timeline: ${timeline}` : '',
    ]
      .filter(Boolean)
      .join(' | ')
    const fullCerita = extra ? `[${extra}]\n${cerita.trim()}` : cerita.trim()

    try {
      const r = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          paket: 'konsultasi',
          nama: nama.trim(),
          wa: fullWa,
          cerita: fullCerita,
          project_type: projectType || 'Free Consultation',
          timeline: timeline || '',
          website,
        }),
      })
      const data = await r.json().catch(() => ({}))
      if (!r.ok) {
        const msg = String(data.error || 'Failed to submit your request.')
        if (/name/i.test(msg)) setFieldErrors({ nama: msg })
        else if (/whatsapp/i.test(msg)) setFieldErrors({ wa: msg })
        else if (/description/i.test(msg)) setFieldErrors({ cerita: msg })
        else setErrorMsg(msg)
        return
      }
      setNama('')
      setWaLocal('')
      setCerita('')
      setWebsite('')
      setProjectType('')
      setTimeline('')
      setPesan(
        'Thank you! Your request has been received. We will contact you on WhatsApp shortly for your free consultation.'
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

      <form onSubmit={kirim} noValidate className="space-y-6">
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
              maxLength={80}
              autoComplete="name"
              aria-invalid={Boolean(fieldErrors.nama)}
              aria-describedby={fieldErrors.nama ? 'order-nama-error' : undefined}
              value={nama}
              onChange={(e) => {
                setNama(e.target.value)
                clearFieldError('nama')
              }}
              placeholder="e.g. Budi Santoso"
              className={`w-full rounded-xl border px-4 py-3 text-sm text-[#171717] outline-none transition-colors focus:bg-white ${
                fieldErrors.nama
                  ? 'border-[#D90429] bg-[#D90429]/[0.03] focus:border-[#D90429]'
                  : 'border-[#E8E8E8] bg-[#EDF2F4]/40 focus:border-[#171717]'
              }`}
            />
            {fieldErrors.nama && (
              <p id="order-nama-error" role="alert" className="mt-1.5 text-xs font-medium text-[#D90429]">
                {fieldErrors.nama}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="order-wa" className="mb-2 block text-sm font-semibold text-[#171717]">
              WhatsApp number
            </label>
            <div className="flex gap-2">
              <select
                aria-label="Country dial code"
                value={countryCode}
                onChange={(e) => {
                  setCountryCode(e.target.value)
                  clearFieldError('wa')
                }}
                className={`shrink-0 rounded-xl border px-2.5 py-3 text-sm font-semibold text-[#171717] outline-none transition-colors focus:bg-white ${
                  fieldErrors.wa
                    ? 'border-[#D90429] bg-[#D90429]/[0.03] focus:border-[#D90429]'
                    : 'border-[#E8E8E8] bg-[#EDF2F4]/40 focus:border-[#171717]'
                }`}
              >
                {COUNTRY_CODES.map((c) => (
                  <option key={c.code} value={c.code} title={c.name}>
                    {c.label}
                  </option>
                ))}
              </select>
              <input
                id="order-wa"
                type="tel"
                inputMode="tel"
                maxLength={14}
                autoComplete="tel-national"
                aria-invalid={Boolean(fieldErrors.wa)}
                aria-describedby={fieldErrors.wa ? 'order-wa-error' : undefined}
                value={waLocal}
                onChange={(e) => {
                  setWaLocal(formatPhoneWithDash(e.target.value))
                  clearFieldError('wa')
                }}
                placeholder="812-3456-7890"
                className={`min-w-0 flex-1 rounded-xl border px-4 py-3 text-sm text-[#171717] outline-none transition-colors focus:bg-white ${
                  fieldErrors.wa
                    ? 'border-[#D90429] bg-[#D90429]/[0.03] focus:border-[#D90429]'
                    : 'border-[#E8E8E8] bg-[#EDF2F4]/40 focus:border-[#171717]'
                }`}
              />
            </div>
            {fieldErrors.wa && (
              <p id="order-wa-error" role="alert" className="mt-1.5 text-xs font-medium text-[#D90429]">
                {fieldErrors.wa}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="order-cerita" className="mb-2 block text-sm font-semibold text-[#171717]">
            Tell us about your project
          </label>
          <textarea
            id="order-cerita"
            maxLength={1800}
            rows={4}
            aria-invalid={Boolean(fieldErrors.cerita)}
            aria-describedby={fieldErrors.cerita ? 'order-cerita-error' : undefined}
            value={cerita}
            onChange={(e) => {
              setCerita(e.target.value)
              clearFieldError('cerita')
            }}
            placeholder="Share your goals, ideas, or any questions you have — we'll help shape the plan during our free consultation."
            className={`w-full rounded-xl border px-4 py-3 text-sm text-[#171717] outline-none transition-colors focus:bg-white ${
              fieldErrors.cerita
                ? 'border-[#D90429] bg-[#D90429]/[0.03] focus:border-[#D90429]'
                : 'border-[#E8E8E8] bg-[#EDF2F4]/40 focus:border-[#171717]'
            }`}
          />
          {fieldErrors.cerita && (
            <p id="order-cerita-error" role="alert" className="mt-1.5 text-xs font-medium text-[#D90429]">
              {fieldErrors.cerita}
            </p>
          )}
        </div>

        <div className="sr-only" aria-hidden="true">
          <label htmlFor="order-hp-ref">Leave this field empty</label>
          <input
            id="order-hp-ref"
            type="text"
            name="hp_ref"
            tabIndex={-1}
            autoComplete="new-password"
            data-lpignore="true"
            data-1p-ignore="true"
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
