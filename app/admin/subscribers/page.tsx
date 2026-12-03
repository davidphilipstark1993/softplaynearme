'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { AlertTriangle, ExternalLink, Loader2, RefreshCw } from 'lucide-react'
import { AdminUnavailable } from '@/components/admin/AdminUnavailable'

interface Subscriber {
  id: number
  name: string
  city_slug: string
  slug: string
  is_active: boolean
  plan: string
  plan_status: string
  billing_interval: string | null
  plan_started_at: string | null
  plan_renews_at: string | null
  trial_ends_at: string | null
  stripe_customer_id: string | null
  owner_name: string | null
  owner_email: string | null
  trial_started_at: string | null
  trial_ended_early: boolean | null
  trial_flag: string | null
  visits: number
  visits_30: number
  visits_prev_30: number
  from_site: number
  from_search: number
  from_social: number
  from_direct: number
  from_other: number
  clicks: number
  enquiries: number
}

interface ClaimRow {
  id: number
  name: string
  email: string
  venue_name: string
  city_slug?: string | null
  venue_slug?: string | null
  created_at: string
  trial_offered?: boolean | null
  trial_refused_reason?: string | null
  subscription_status?: string | null
  trial_ends_at?: string | null
}

interface Data {
  summary: {
    live: number
    trialing: number
    paying: number
    pastDue: number
    cancelled: number
    trialsEndingThisWeek: number
    monthlyRevenue: number
    flagged: number
    trackingSince: string | null
  }
  subscribers: Subscriber[]
  pendingCheckout: ClaimRow[]
  awaitingApproval: ClaimRow[]
}

const STATUS_STYLE: Record<string, string> = {
  trialing: 'bg-sky-100 text-sky-800',
  active: 'bg-green-100 text-green-800',
  past_due: 'bg-amber-100 text-amber-800',
  cancelled: 'bg-slate-100 text-slate-600',
  inactive: 'bg-slate-100 text-slate-600',
}
const STATUS_LABEL: Record<string, string> = {
  trialing: 'Free month',
  active: 'Paying',
  past_due: 'Payment failed',
  cancelled: 'Cancelled',
  inactive: 'Inactive',
}

const day = (s: string | null | undefined) =>
  s ? new Date(s).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '—'

function trend(now: number, prev: number) {
  if (!prev) return now ? 'new' : ''
  const pct = Math.round(((now - prev) / prev) * 100)
  return `${pct > 0 ? '+' : ''}${pct}%`
}

export default function AdminSubscribersPage() {
  const [authed, setAuthed] = useState<boolean | null>(null)
  const [dbError, setDbError] = useState('')
  const [password, setPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  const [data, setData] = useState<Data | null>(null)
  const [loading, setLoading] = useState(false)

  const load = useCallback(async () => {
    setLoading(true)
    setDbError('')
    try {
      const res = await fetch('/api/admin/subscribers', { cache: 'no-store' })
      if (res.status === 401) { setAuthed(false); return }
      const json = await res.json()
      if (!res.ok) { setAuthed(true); setDbError(json.error || 'Could not load'); return }
      setAuthed(true)
      setData(json)
    } catch {
      setDbError('Could not reach the server')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { load() }, [load])

  async function login(e: React.FormEvent) {
    e.preventDefault()
    setLoginError('')
    const res = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ secret: password }),
    })
    if (res.ok) load()
    else setLoginError('Incorrect password')
  }

  if (authed === false) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl p-8 w-full max-w-sm shadow-xl">
          <h1 className="text-xl font-bold text-slate-900 mb-6 text-center">Admin Access</h1>
          <form onSubmit={login} className="space-y-4">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Admin password"
              className="w-full border border-slate-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-slate-700"
              autoFocus
            />
            {loginError && <p className="text-red-600 text-sm">{loginError}</p>}
            <button type="submit" className="w-full bg-slate-900 text-white font-semibold py-3 rounded-lg text-sm hover:bg-slate-800 transition-colors">
              Sign in
            </button>
          </form>
        </div>
      </div>
    )
  }

  if (dbError && !data) return <AdminUnavailable onRetry={load} />

  const s = data?.summary
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Subscribers</h1>
            <p className="text-slate-500 text-sm mt-0.5">
              Venues on Premium or Bespoke, in a free month, or that have cancelled. Visits are counted from the day each plan started.
            </p>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <button onClick={load} disabled={loading} className="inline-flex items-center gap-1.5 text-slate-600 hover:text-slate-900 disabled:opacity-50">
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />} Refresh
            </button>
            <Link href="/admin" className="text-slate-500 hover:underline">&larr; Admin</Link>
          </div>
        </div>

        {!data ? (
          <div className="flex items-center gap-2 text-slate-500 text-sm"><Loader2 className="h-4 w-4 animate-spin" /> Loading…</div>
        ) : (
          <>
            <div className="grid grid-cols-2 md:grid-cols-6 gap-3 mb-6">
              {[
                ['Live now', s!.live, 'Free month + paying'],
                ['Free month', s!.trialing, `${s!.trialsEndingThisWeek} ending in 7 days`],
                ['Paying', s!.paying, `≈ £${s!.monthlyRevenue.toFixed(2)}/month`],
                ['Payment failed', s!.pastDue, 'Premium paused'],
                ['Cancelled', s!.cancelled, 'Back on free'],
                ['Flagged', s!.flagged, 'Free-month checks'],
              ].map(([label, value, note]) => (
                <div key={label as string} className="bg-white rounded-xl border border-slate-200 p-4">
                  <p className="text-xs font-medium text-slate-500">{label}</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">{value}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{note}</p>
                </div>
              ))}
            </div>

            <p className="text-xs text-slate-500 mb-3">
              Visits = real people opening the venue&apos;s page (bots and page rebuilds are not counted), once per visitor per session.
              {s!.trackingSince ? ` Tracking started ${day(s!.trackingSince)}; earlier visits aren't included.` : ' Tracking starts once this release is live.'}
              {' '}&ldquo;From our site&rdquo; = visitors who clicked through from another Soft Play Near Me page, which is where featured placement shows.
            </p>

            <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto mb-8">
              <table className="w-full text-sm">
                <thead className="bg-slate-50 text-slate-600 text-xs uppercase tracking-wide">
                  <tr>
                    <th className="text-left px-4 py-3">Venue</th>
                    <th className="text-left px-4 py-3">Owner</th>
                    <th className="text-left px-4 py-3">Plan</th>
                    <th className="text-left px-4 py-3">Started</th>
                    <th className="text-left px-4 py-3">Next payment</th>
                    <th className="text-right px-4 py-3">Visits since start</th>
                    <th className="text-right px-4 py-3">Last 30 days</th>
                    <th className="text-right px-4 py-3">Clicks</th>
                    <th className="text-right px-4 py-3">Enquiries</th>
                    <th className="px-4 py-3"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {data.subscribers.length === 0 && (
                    <tr><td colSpan={10} className="px-4 py-8 text-center text-slate-500">No subscribers yet.</td></tr>
                  )}
                  {data.subscribers.map((v) => (
                    <tr key={v.id} className="align-top">
                      <td className="px-4 py-3">
                        <a href={`/soft-play/${v.city_slug}/${v.slug}`} target="_blank" rel="noreferrer" className="font-medium text-slate-900 hover:underline">{v.name}</a>
                        <p className="text-xs text-slate-500">{v.city_slug}{v.is_active ? '' : ' · listing hidden'}</p>
                        {v.trial_flag && (
                          <p className="mt-1 inline-flex items-start gap-1 text-xs text-amber-700"><AlertTriangle className="h-3.5 w-3.5 mt-0.5 shrink-0" />{v.trial_flag}</p>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-slate-900">{v.owner_name || '—'}</p>
                        {v.owner_email && <a href={`mailto:${v.owner_email}`} className="text-xs text-purple-600 hover:underline">{v.owner_email}</a>}
                      </td>
                      <td className="px-4 py-3">
                        <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${STATUS_STYLE[v.plan_status] || STATUS_STYLE.inactive}`}>
                          {STATUS_LABEL[v.plan_status] || v.plan_status}
                        </span>
                        <p className="text-xs text-slate-500 mt-1 capitalize">
                          {v.plan}{v.billing_interval ? ` · ${v.billing_interval === 'year' ? 'annual' : 'monthly'}` : ''}
                          {v.trial_started_at ? (v.trial_ended_early ? ' · free month refused' : ' · had free month') : ''}
                        </p>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">{day(v.plan_started_at)}</td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        {v.plan_status === 'trialing'
                          ? <>{day(v.trial_ends_at)}<p className="text-xs text-sky-700">first payment</p></>
                          : v.plan_status === 'active' ? day(v.plan_renews_at) : '—'}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <p className="font-semibold text-slate-900">{v.visits ?? 0}</p>
                        <p className="text-xs text-slate-500 whitespace-nowrap">
                          {v.from_site} from our site · {v.from_search} search
                        </p>
                        <p className="text-xs text-slate-400 whitespace-nowrap">
                          {v.from_direct} direct · {v.from_social} social · {v.from_other} other
                        </p>
                      </td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        {v.visits_30 ?? 0}
                        <p className="text-xs text-slate-500">{trend(v.visits_30, v.visits_prev_30)}</p>
                      </td>
                      <td className="px-4 py-3 text-right">{v.clicks ?? 0}</td>
                      <td className="px-4 py-3 text-right">{v.enquiries ?? 0}</td>
                      <td className="px-4 py-3">
                        {v.stripe_customer_id && (
                          <a href={`https://dashboard.stripe.com/customers/${v.stripe_customer_id}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs text-purple-600 hover:underline whitespace-nowrap">
                            Stripe <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {data.awaitingApproval.length > 0 && (
              <section className="mb-8">
                <h2 className="font-semibold text-slate-900 mb-1">Signed up, listing awaiting approval</h2>
                <p className="text-sm text-slate-500 mb-3">New venues that have set up Direct Debit. Premium switches on when you approve the listing in Owners / Claims.</p>
                <ClaimTable rows={data.awaitingApproval} kind="awaiting" />
              </section>
            )}

            <section>
              <h2 className="font-semibold text-slate-900 mb-1">Started sign-up, didn&apos;t finish (last 90 days)</h2>
              <p className="text-sm text-slate-500 mb-3">Went to Stripe&apos;s Direct Debit page but never completed it. Worth a follow-up email.</p>
              <ClaimTable rows={data.pendingCheckout} kind="pending" />
            </section>
          </>
        )}
      </div>
    </div>
  )
}

function ClaimTable({ rows, kind }: { rows: ClaimRow[]; kind: 'pending' | 'awaiting' }) {
  if (!rows.length) return <p className="text-sm text-slate-400">None.</p>
  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="bg-slate-50 text-slate-600 text-xs uppercase tracking-wide">
          <tr>
            <th className="text-left px-4 py-3">Venue</th>
            <th className="text-left px-4 py-3">Owner</th>
            <th className="text-left px-4 py-3">Date</th>
            <th className="text-left px-4 py-3">{kind === 'pending' ? 'Free month offered?' : 'Status'}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {rows.map((c) => (
            <tr key={c.id}>
              <td className="px-4 py-3">
                {c.city_slug && c.venue_slug
                  ? <a href={`/soft-play/${c.city_slug}/${c.venue_slug}`} target="_blank" rel="noreferrer" className="hover:underline">{c.venue_name}</a>
                  : c.venue_name}
              </td>
              <td className="px-4 py-3">
                {c.name}
                <a href={`mailto:${c.email}`} className="block text-xs text-purple-600 hover:underline">{c.email}</a>
              </td>
              <td className="px-4 py-3 whitespace-nowrap">{day(c.created_at)}</td>
              <td className="px-4 py-3 text-slate-600">
                {kind === 'pending'
                  ? c.trial_offered == null ? '—' : c.trial_offered ? 'Yes' : `No (${c.trial_refused_reason || 'not eligible'})`
                  : c.subscription_status === 'trialing' ? `Free month until ${day(c.trial_ends_at)}` : (c.subscription_status || 'Paying')}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
