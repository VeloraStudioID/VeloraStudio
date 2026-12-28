import { useState, type FormEvent } from 'react'

type Order = { id: number; nama: string; wa: string; paket: string; cerita: string; harga: number; status: string }
const AKSI: Record<string, [string, string][]> = {
  baru: [['dikonfirmasi', 'Confirm'], ['ditolak', 'Reject']],
  dikonfirmasi: [['dp_dibayar', 'Mark deposit paid']],
  dp_dibayar: [['selesai', 'Mark completed']],
}

const BADGE: Record<string, string> = {
  baru: 'border-black bg-black text-white',
  dikonfirmasi: 'border-black text-black',
  dp_dibayar: 'border-neutral-400 text-neutral-700',
  selesai: 'border-[#E8E8E8] bg-neutral-100 text-neutral-700',
  ditolak: 'border-[#E8E8E8] text-neutral-400 line-through',
}

export default function Dashboard() {
  const [token, setToken] = useState('')
  const [orders, setOrders] = useState<Order[] | null>(null)
  const [error, setError] = useState('')

  async function api(path: string, init: RequestInit = {}) {
    const r = await fetch('/api/admin' + path, { ...init, headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' } })
    if (!r.ok) throw new Error()
    return r.json()
  }
  async function muat(e?: FormEvent) {
    e?.preventDefault()
    try { setOrders(await api('/orders')); setError('') }
    catch { setError('Failed to load. Check your token and make sure the API is running.') }
  }
  async function ubah(id: number, status: string) {
    try { await api(`/orders/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) }); await muat() }
    catch { setError('Failed to update status.') }
  }

  return (
    <div className="space-y-6">
      <form onSubmit={muat} className="flex flex-wrap items-end gap-3">
        <label className="block flex-1 min-w-[220px]">
          <span className="mb-1.5 block text-sm font-semibold">Admin token</span>
          <input
            type="password"
            value={token}
            onChange={(e) => setToken(e.target.value)}
            required
            className="w-full rounded-lg border border-[#E8E8E8] px-4 py-2.5 text-sm outline-none focus:border-black"
          />
        </label>
        <button className="rounded-full bg-black px-6 py-2.5 text-sm font-bold text-white hover:bg-neutral-800 cursor-pointer">
          {orders ? 'Reload' : 'Sign in'}
        </button>
      </form>

      {error && <p role="alert" className="rounded-lg border border-black px-4 py-3 text-sm">{error}</p>}

      {orders && (
        <div className="space-y-4">
          <p className="text-sm text-neutral-600">
            <b className="text-black">{orders.length}</b> orders,{' '}
            <b className="text-black">{orders.filter((o) => o.status === 'baru').length}</b> pending confirmation
          </p>

          <div className="overflow-x-auto rounded-lg border border-[#E8E8E8]">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="border-b border-[#E8E8E8] bg-neutral-50 text-xs uppercase tracking-wider text-neutral-500">
                <tr>
                  <th className="px-4 py-3 font-semibold">Order</th>
                  <th className="px-4 py-3 font-semibold">Package</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8E8E8]">
                {orders.map((o) => (
                  <tr key={o.id} className="align-top">
                    <td className="px-4 py-3">
                      <div className="font-bold">#{o.id} {o.nama}</div>
                      <div className="text-xs text-neutral-500">WA {o.wa}</div>
                      <p className="mt-1 text-xs text-neutral-600 max-w-xs">{o.cerita}</p>
                    </td>
                    <td className="px-4 py-3">
                      <div>{o.paket}</div>
                      <div className="text-xs text-neutral-500">Rp{o.harga.toLocaleString('en-US')}</div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-semibold ${BADGE[o.status] ?? 'border-[#E8E8E8]'}`}>
                        {o.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-2">
                        {AKSI[o.status]?.map(([s, label]) => (
                          <button
                            key={s}
                            onClick={() => ubah(o.id, s)}
                            className="rounded-full border border-[#E8E8E8] px-3 py-1 text-xs font-semibold hover:border-black cursor-pointer"
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
