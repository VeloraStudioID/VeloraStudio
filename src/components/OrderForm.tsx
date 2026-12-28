import { useState, type FormEvent } from 'react'

const STEPS = ['Package', 'Details', 'Contact']

const PACKAGES = [
  {
    id: 'konsultasi',
    title: 'Free Consultation',
    price: 'Free',
    desc: 'Not sure which website you need? Tell us your goals and we will recommend the best option.',
    badge: 'Recommended for beginners',
  },
  {
    id: 'promosi',
    title: 'Landing Page',
    price: 'From Rp2,000,000',
    desc: 'Single-page site focused on explaining your offer and bringing in leads.',
  },
  {
    id: 'profil',
    title: 'Company Profile',
    price: 'From Rp5,000,000',
    desc: 'Multi-page website that builds trust and showcases your services & portfolio.',
  },
  {
    id: 'toko',
    title: 'Web & Online Store',
    price: 'From Rp8,000,000',
    desc: 'Product catalog, custom dashboard, or interactive web application.',
  },
]

const GOALS = ['Get more leads', 'Build brand trust', 'Sell products online', 'Not sure yet']
const TIMELINES = ['ASAP', '2–4 weeks', '1–2 months', 'Flexible']
const BUDGETS = ['Under Rp3M', 'Rp3M–Rp6M', 'Rp6M+', 'Need guidance']

export default function OrderForm() {
  const [step, setStep] = useState(0)
  const [paket, setPaket] = useState('konsultasi')
  const [goal, setGoal] = useState('')
  const [timeline, setTimeline] = useState('')
  const [budget, setBudget] = useState('')
  const [cerita, setCerita] = useState('')
  const [nama, setNama] = useState('')
  const [wa, setWa] = useState('')
  const [pesan, setPesan] = useState('')
  const [sibuk, setSibuk] = useState(false)

  const selectedPackage = PACKAGES.find((p) => p.id === paket) ?? PACKAGES[0]

  async function kirim(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (step < STEPS.length - 1) {
      setStep(step + 1)
      return
    }
    setSibuk(true)
    setPesan('')

    const extra = [
      goal ? `Goal: ${goal}` : '',
      timeline ? `Timeline: ${timeline}` : '',
      budget ? `Budget: ${budget}` : '',
    ]
      .filter(Boolean)
      .join(' | ')
    const fullCerita = extra ? `[${extra}]\n${cerita}` : cerita

    try {
      const r = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ paket, nama, wa, cerita: fullCerita }),
      })
      if (!r.ok) throw new Error()
      const data = await r.json()
      setNama('')
      setWa('')
      setCerita('')
      setGoal('')
      setTimeline('')
      setBudget('')
      setStep(0)
      setPesan(
        `Request #${data.id} received! We will contact you on WhatsApp shortly to discuss your project.`
      )
    } catch {
      setPesan('Failed to submit your request. Please check your entries and try again.')
    } finally {
      setSibuk(false)
    }
  }

  return (
    <div className="w-full max-w-3xl rounded-3xl border border-[#E8E8E8] bg-white p-6 shadow-sm sm:p-10">
      <ol className="mb-10 flex items-center justify-between gap-2">
        {STEPS.map((label, i) => {
          const isActive = i === step
          const isDone = i < step
          return (
            <li key={label} className="flex flex-1 items-center gap-3 last:flex-none">
              <div className="flex items-center gap-3">
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 text-sm font-bold transition-colors ${
                    isActive
                      ? 'border-[#D90429] bg-[#D90429] text-white'
                      : isDone
                      ? 'border-[#171717] bg-[#171717] text-white'
                      : 'border-[#E8E8E8] bg-white text-[#171717]/40'
                  }`}
                >
                  {isDone ? '✓' : i + 1}
                </span>
                <span
                  className={`text-sm font-semibold sm:text-base ${
                    isActive ? 'text-[#171717]' : isDone ? 'text-[#171717]/80' : 'text-[#171717]/40'
                  }`}
                >
                  {label}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div
                  className={`mx-2 h-0.5 flex-1 rounded-full ${
                    isDone ? 'bg-[#171717]' : 'bg-[#E8E8E8]'
                  }`}
                />
              )}
            </li>
          )
        })}
      </ol>

      <form onSubmit={kirim} className="space-y-6">
        {step === 0 && (
          <div>
            <h2 className="text-2xl font-bold text-[#171717]">What would you like to build?</h2>
            <p className="mt-1 text-sm text-[#171717]/65">
              Choose the option that fits best. You can always adjust it later during our chat.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {PACKAGES.map((item) => {
                const selected = paket === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setPaket(item.id)}
                    className={`cursor-pointer rounded-2xl border-2 p-5 text-left transition-all ${
                      selected
                        ? 'border-[#D90429] bg-[#D90429]/[0.04]'
                        : 'border-[#E8E8E8] bg-[#EDF2F4]/40 hover:border-[#171717]/40'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-base font-bold text-[#171717]">{item.title}</span>
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 text-[10px] font-bold ${
                          selected
                            ? 'border-[#D90429] bg-[#D90429] text-white'
                            : 'border-[#8D99AE]'
                        }`}
                      >
                        {selected ? '✓' : ''}
                      </span>
                    </div>
                    <div className="mt-1 text-sm font-semibold text-[#D90429]">{item.price}</div>
                    <p className="mt-2 text-xs leading-relaxed text-[#171717]/70">{item.desc}</p>
                    {item.badge && (
                      <span className="mt-3 inline-block rounded-full bg-[#171717] px-2.5 py-0.5 text-[10px] font-semibold text-white">
                        {item.badge}
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-[#171717]">
                {paket === 'konsultasi' ? 'Tell us about your consultation needs' : 'Project details'}
              </h2>
              <p className="mt-1 text-sm text-[#171717]/65">
                {paket === 'konsultasi'
                  ? 'A few quick details help us prepare the right recommendations before we contact you.'
                  : 'Share a short overview of what you want to achieve.'}
              </p>
            </div>

            <div>
              <span className="mb-2.5 block text-sm font-semibold text-[#171717]">Main goal</span>
              <div className="flex flex-wrap gap-2">
                {GOALS.map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGoal(g)}
                    className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                      goal === g
                        ? 'border-[#171717] bg-[#171717] text-white'
                        : 'border-[#E8E8E8] bg-white text-[#171717]/80 hover:border-[#171717]'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <span className="mb-2.5 block text-sm font-semibold text-[#171717]">Target timeline</span>
                <div className="flex flex-wrap gap-2">
                  {TIMELINES.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTimeline(t)}
                      className={`cursor-pointer rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors ${
                        timeline === t
                          ? 'border-[#171717] bg-[#171717] text-white'
                          : 'border-[#E8E8E8] bg-white text-[#171717]/80 hover:border-[#171717]'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="mb-2.5 block text-sm font-semibold text-[#171717]">Estimated budget</span>
                <div className="flex flex-wrap gap-2">
                  {BUDGETS.map((b) => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => setBudget(b)}
                      className={`cursor-pointer rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors ${
                        budget === b
                          ? 'border-[#171717] bg-[#171717] text-white'
                          : 'border-[#E8E8E8] bg-white text-[#171717]/80 hover:border-[#171717]'
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-[#171717]">
                Tell us about your business
              </span>
              <textarea
                name="cerita"
                rows={4}
                value={cerita}
                onChange={(e) => setCerita(e.target.value)}
                required
                minLength={5}
                placeholder="What does your business do? Do you already have a website, logo, or reference site?"
                className="w-full rounded-xl border border-[#E8E8E8] bg-[#EDF2F4]/30 px-4 py-3.5 text-sm outline-none focus:border-[#171717] focus:bg-white"
              />
            </label>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-[#171717]">Where can we reach you?</h2>
              <p className="mt-1 text-sm text-[#171717]/65">
                We will follow up on WhatsApp with clear next steps — no pressure.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E8E8E8] bg-[#EDF2F4]/50 p-4 text-sm">
              <div className="font-bold text-[#171717]">
                Selected: {selectedPackage.title} ({selectedPackage.price})
              </div>
              {(goal || timeline || budget) && (
                <div className="mt-1 text-xs text-[#171717]/70">
                  {[goal, timeline, budget].filter(Boolean).join(' · ')}
                </div>
              )}
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-[#171717]">Your name</span>
                <input
                  name="nama"
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  required
                  minLength={2}
                  placeholder="e.g. Budi Santoso"
                  className="w-full rounded-xl border border-[#E8E8E8] bg-[#EDF2F4]/30 px-4 py-3.5 text-sm outline-none focus:border-[#171717] focus:bg-white"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-[#171717]">WhatsApp number</span>
                <input
                  name="wa"
                  type="tel"
                  value={wa}
                  onChange={(e) => setWa(e.target.value)}
                  required
                  pattern="[0-9+ \-]{9,16}"
                  placeholder="0812-3456-7890"
                  className="w-full rounded-xl border border-[#E8E8E8] bg-[#EDF2F4]/30 px-4 py-3.5 text-sm outline-none focus:border-[#171717] focus:bg-white"
                />
              </label>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E8E8E8] pt-6">
          {step > 0 ? (
            <button
              type="button"
              onClick={() => setStep(step - 1)}
              className="cursor-pointer rounded-full border border-[#E8E8E8] px-6 py-3 text-sm font-semibold text-[#171717] hover:border-[#171717]"
            >
              ← Back
            </button>
          ) : (
            <span />
          )}

          <button
            type="submit"
            disabled={sibuk}
            className="cursor-pointer rounded-full bg-[#D90429] px-8 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#171717] disabled:opacity-50"
          >
            {step < STEPS.length - 1
              ? 'Continue →'
              : sibuk
              ? 'Sending...'
              : paket === 'konsultasi'
              ? 'Request Free Consultation →'
              : 'Submit Project →'}
          </button>
        </div>

        {pesan && (
          <p role="status" className="rounded-xl border border-[#1F7A50]/30 bg-[#1F7A50]/10 px-4 py-3 text-sm font-medium text-[#1F7A50]">
            {pesan}
          </p>
        )}
      </form>
    </div>
  )
}
