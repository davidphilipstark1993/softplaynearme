'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { Check, Copy, Loader2, Mail, Phone, RefreshCw, Undo2 } from 'lucide-react'
import { AdminUnavailable } from '@/components/admin/AdminUnavailable'

interface Enquiry {
  id: number
  name: string
  email: string
  phone: string | null
  message: string
  created_at: string
  notified: boolean
  forwarded_at: string | null
  venue_id: number | null
  venue_name: string | null
  city_slug: string | null
  slug: string | null
  is_active: boolean | null
  venue_phone: string | null
  venue_website: string | null
  plan: string | null
  plan_status: string | null
  lead_email: string | null
  contact_email: string | null
  venue_email: string | null
  owner_email: string | null
}

interface Counts { open: number; forwarded: number; auto_emailed: number; total: number }

const TABS = [
  { key: 'open', label: 'To forward' },
  { key: 'forwarded', label: 'Forwarded' },
  { key: 'all', label: 'All' },
] as const

const when = (s: string) =>
  new Date(s).toLocaleString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })

/** Every distinct address we hold for the venue, best first. */
function venueEmails(e: Enquiry): string[] {
  return [...new Set([e.lead_email, e.owner_email, e.contact_email, e.venue_email].filter((x): x is string => !!x))]
}

function forwardMailto(e: Enquiry, to: string): string {
  const subject = `New enquiry from ${e.name} via Soft Play Near Me`
  const body = [
    `Hi ${e.venue_name || ''},`,
    '',
    `A parent sent this message to you through your listing on Soft Play Near Me:`,
    '',
    `From: ${e.name}`,
    `Email: ${e.email}`,
    e.phone ? `Phone: ${e.phone}` : null,
    `Sent: ${when(e.created_at)}`,
    '',
    e.message,
    '',
    `You can reply to them directly at ${e.email}.`,
    '',
    'Soft Play Near Me',
    'https://www.softplaynearme.co.uk',
  ].filter((l) => l !== null).join('\n')
  return `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export default function AdminEnquiriesPage() {
  const [authed, setAuthed] = useState<boolean | null>(null)
  const [error, setError] = useState('')
  const [password, setPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  const [show, setShow] = useState<(typeof TABS)[number]['key']>('open')
  const [rows, setRows] = useState<Enquiry[] | null>(null)
  const [counts, setCounts] = useState<Counts | null>(null)
  const [loading, setLoading] = useState(false)
  const [busy, setBusy] = useState<number | null>(null)
  const [copied, setCopied] = useState<string | null>(null)

  const load = useCallback(async (tab: string) => {
    setLoading(true)
    setError('')
    try {
      const res = await fetch(`/api/admin/enquiries?show=${tab}`, { cache: 'no-store' })
      if (res.status === 401) { setAuthed(false); return }
      const json = await res.json()
      setAuthed(true)
      if (!res.ok) { setError(json.error || 'Could not load'); return }
      setRows(json.enquiries)
      setCounts(json.counts)
    } catch {
      setError('Could not reach the server')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { load(show) }, [load, show])

  async function login(ev: React.FormEvent) {
    ev.preventDefault()
    setLoginError('')
    const res = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ secret: password }),
    })
    if (res.ok) load(show)
    else setLoginError('Incorrect password')
  }

  async function setForwarded(id: number, forwarded: boolean) {
    setBusy(id)
    try {
      const res = await fetch('/api/admin/enquiries', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, forwarded }),
      })
      if (res.ok) await load(show)
    } finally {
      setBusy(null)
    }
  }

  async function copy(text: string, key: string) {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(key)
      setTimeout(() => setCopied(null), 1500)
    } catch {
      // clipboard blocked: nothing to do
    }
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

  if (error && !rows) return <AdminUnavailable onRetry={() => load(show)} />

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-2xl font-bold text-slate-900">Enquiries</h1>
          <div className="flex items-center gap-3 text-sm">
            <button onClick={() => load(show)} disabled={loading} className="inline-flex items-center gap-1.5 text-slate-600 hover:text-slate-900 disabled:opacity-50">
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />} Refresh
            </button>
            <Link href="/admin" className="text-slate-500 hover:underline">&larr; Admin</Link>
          </div>
        </div>
        <p className="text-slate-500 text-sm mb-5">
          Messages parents send from a venue page&apos;s &ldquo;Message&rdquo; form. Premium venues get them by email automatically;
          the rest only arrive here. &ldquo;Forward by email&rdquo; opens your email app with the message ready to send.
          {counts ? ` ${counts.total} in total, ${counts.auto_emailed} sent to Premium venues automatically.` : ''}
        </p>

        <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 mb-5 text-sm">
          {TABS.map((t) => (
            <button
              key={t.key}
              onClick={() => setShow(t.key)}
              className={`px-3 py-1.5 rounded-md font-medium ${show === t.key ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'}`}
            >
              {t.label}
              {counts && t.key !== 'all' ? ` (${t.key === 'open' ? counts.open : counts.forwarded})` : ''}
            </button>
          ))}
        </div>

        {!rows ? (
          <div className="flex items-center gap-2 text-slate-500 text-sm"><Loader2 className="h-4 w-4 animate-spin" /> Loading…</div>
        ) : rows.length === 0 ? (
          <p className="text-sm text-slate-500 bg-white rounded-xl border border-slate-200 p-6 text-center">
            {show === 'open' ? 'Nothing waiting to be forwarded.' : 'No messages here.'}
          </p>
        ) : (
          <div className="space-y-4">
            {rows.map((e) => {
              const emails = venueEmails(e)
              return (
                <article key={e.id} className="bg-white rounded-xl border border-slate-200 p-5">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                    <div>
                      {e.city_slug && e.slug ? (
                        <a href={`/soft-play/${e.city_slug}/${e.slug}`} target="_blank" rel="noreferrer" className="font-semibold text-slate-900 hover:underline">
                          {e.venue_name}
                        </a>
                      ) : (
                        <span className="font-semibold text-slate-900">{e.venue_name || `Venue #${e.venue_id ?? '?'}`}</span>
                      )}
                      <p className="text-xs text-slate-500">
                        {e.city_slug}{e.is_active === false ? ' · listing hidden' : ''} · {when(e.created_at)}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {e.notified && <span className="rounded-full bg-purple-100 text-purple-800 px-2 py-0.5 text-xs font-medium">Emailed to venue (Premium)</span>}
                      {e.forwarded_at && <span className="rounded-full bg-green-100 text-green-800 px-2 py-0.5 text-xs font-medium">Forwarded {when(e.forwarded_at)}</span>}
                      {!e.notified && !e.forwarded_at && <span className="rounded-full bg-amber-100 text-amber-800 px-2 py-0.5 text-xs font-medium">Not passed on yet</span>}
                    </div>
                  </div>

                  <div className="rounded-lg bg-slate-50 border border-slate-100 p-4 mb-3">
                    <p className="text-sm text-slate-900 whitespace-pre-wrap">{e.message}</p>
                    <p className="text-xs text-slate-500 mt-3">
                      From <strong className="text-slate-700">{e.name}</strong> ·{' '}
                      <a href={`mailto:${e.email}`} className="text-purple-600 hover:underline">{e.email}</a>
                      {e.phone && <> · <a href={`tel:${e.phone}`} className="text-purple-600 hover:underline">{e.phone}</a></>}
                    </p>
                  </div>

                  <div className="text-xs text-slate-600 mb-3">
                    <span className="font-medium text-slate-700">Venue contact: </span>
                    {emails.length ? emails.map((m, i) => (
                      <span key={m}>
                        {i > 0 && ', '}
                        <button onClick={() => copy(m, `${e.id}-${m}`)} className="inline-flex items-center gap-0.5 text-purple-600 hover:underline" title="Copy address">
                          {m} {copied === `${e.id}-${m}` ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                        </button>
                      </span>
                    )) : <span className="text-amber-700">no email on file</span>}
                    {e.venue_phone && <> · <Phone className="inline h-3 w-3" /> <a href={`tel:${e.venue_phone}`} className="hover:underline">{e.venue_phone}</a></>}
                    {e.venue_website && <> · <a href={e.venue_website} target="_blank" rel="noreferrer" className="hover:underline">website</a></>}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {emails[0] && (
                      <a
                        href={forwardMailto(e, emails[0])}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium px-3 py-1.5"
                      >
                        <Mail className="h-4 w-4" /> Forward by email
                      </a>
                    )}
                    <button
                      onClick={() => copy(`${e.message}\n\nFrom: ${e.name} <${e.email}>${e.phone ? `, ${e.phone}` : ''}`, `msg-${e.id}`)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-sm px-3 py-1.5"
                    >
                      {copied === `msg-${e.id}` ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />} Copy message
                    </button>
                    {e.forwarded_at ? (
                      <button onClick={() => setForwarded(e.id, false)} disabled={busy === e.id} className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 disabled:opacity-50">
                        <Undo2 className="h-4 w-4" /> Mark not forwarded
                      </button>
                    ) : (
                      <button onClick={() => setForwarded(e.id, true)} disabled={busy === e.id} className="inline-flex items-center gap-1.5 rounded-lg border border-green-300 bg-white hover:bg-green-50 text-green-800 text-sm px-3 py-1.5 disabled:opacity-50">
                        {busy === e.id ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />} Mark as forwarded
                      </button>
                    )}
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
