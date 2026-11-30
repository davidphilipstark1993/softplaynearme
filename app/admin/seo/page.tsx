import type { Metadata } from 'next'
import Link from 'next/link'
import { cookies } from 'next/headers'
import { verifyAdminSessionToken } from '@/lib/adminAuth'
import { getPool } from '@/lib/pool'
import { visibleVenueTypeSql } from '@/lib/venueTypes'
import { isVenueIndexable, VENUE_FACT_COLUMNS, INDEXING } from '@/lib/indexing'
import { blogPosts } from '@/lib/blogPosts'
import { HUB_SLUGS, hubPath } from '@/lib/categoryHubs'
import { getCityBySlug } from '@/lib/venues'
import { upcomingMoments } from '@/lib/seasonal'
import { getPricedVenues } from '@/lib/priceData'
import sitemap from '@/app/sitemap'
import { AdminSeoLogin } from './AdminSeoLogin'
import { GscCsvAnalyzer } from './GscCsvAnalyzer'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'SEO dashboard (admin)', robots: { index: false, follow: false } }

/** Specialist pages need at least this many matching, indexable soft play venues in a town. */
const MIN_SPECIALIST = INDEXING.minFilterVenues

/** Facility → SQL condition. Only `true` counts: false/NULL both mean "not confirmed" in this data. */
type Row = Record<string, unknown>
const FACILITIES: { key: string; label: string; test: (r: Row) => boolean; live?: string }[] = [
  { key: 'parties', label: 'Parties', test: (r) => r.parties === true, live: 'birthday-parties' },
  { key: 'toddler', label: 'Toddler area', test: (r) => r.toddler_area === true, live: 'toddler' },
  { key: 'sen', label: 'SEN', test: (r) => r.sen_friendly === true || r.has_sen_sessions === true, live: 'sen-friendly' },
  { key: 'cafe', label: 'Café', test: (r) => r.cafe === true, live: 'with-cafe' },
  { key: 'baby', label: 'Baby / under-1s', test: (r) => r.baby_area === true || r.under_1s === true || r.has_under_1s === true },
  { key: 'outdoor', label: 'Outdoor play', test: (r) => r.outdoor_play === true || r.has_outdoor_play === true },
  { key: 'wheelchair', label: 'Wheelchair access', test: (r) => r.wheelchair_access === true || r.disabled_access === true },
  { key: 'roleplay', label: 'Role play', test: (r) => r.role_play === true || r.has_role_play === true || r.role_play_area === true || /role[ -]?play/i.test(String(r.name)) },
  { key: 'parking', label: 'Parking', test: (r) => r.parking === true || r.free_parking === true },
  { key: 'price', label: 'Price held', test: (r) => r.price_from != null },
]

const FIELDS: { label: string; sql: string }[] = [
  { label: 'Website', sql: "website IS NOT NULL AND website <> ''" },
  { label: 'Phone', sql: "phone IS NOT NULL AND phone <> ''" },
  { label: 'Postcode', sql: "postcode IS NOT NULL AND postcode <> ''" },
  { label: 'Coordinates', sql: 'lat IS NOT NULL AND lng IS NOT NULL' },
  { label: 'Structured opening hours', sql: 'opening_hours IS NOT NULL' },
  { label: 'Age range', sql: 'age_range_min IS NOT NULL OR age_range_max IS NOT NULL' },
  { label: 'Child price', sql: 'price_from IS NOT NULL' },
  { label: 'Party details', sql: "party_info IS NOT NULL AND party_info <> ''" },
  { label: 'Meta description', sql: "meta_description IS NOT NULL AND meta_description <> ''" },
  { label: 'Main image', sql: "main_image_url IS NOT NULL AND main_image_url <> ''" },
  { label: 'Verified in last 12 months', sql: "last_verified_at > now() - interval '12 months'" },
]

const pct = (n: number, d: number) => (d ? `${Math.round((n / d) * 100)}%` : '—')

async function loadData() {
  const pool = getPool()
  const scope = `is_active AND ${visibleVenueTypeSql('venues')}`
  const [types, fields, matrix, dupMeta, stale] = await Promise.all([
    pool.query(`SELECT COALESCE(venue_type, 'unset') AS t, count(*)::int AS n FROM venues WHERE is_active GROUP BY 1 ORDER BY 2 DESC`),
    pool.query(`SELECT count(*)::int AS total, ${FIELDS.map((f, i) => `count(*) FILTER (WHERE ${f.sql})::int AS f${i}`).join(', ')} FROM venues WHERE ${scope}`),
    pool.query(
      `SELECT v.city_slug, v.under_1s, v.has_under_1s, v.outdoor_play, v.disabled_access, v.role_play, v.has_role_play,
              v.role_play_area, v.free_parking, ${VENUE_FACT_COLUMNS}
         FROM venues v WHERE v.is_active AND ${visibleVenueTypeSql('v')}`,
    ),
    pool.query(`SELECT count(*)::int AS groups, COALESCE(sum(n), 0)::int AS rows FROM (SELECT meta_description, count(*) n FROM venues WHERE ${scope} AND meta_description IS NOT NULL GROUP BY 1 HAVING count(*) > 1) d`),
    pool.query(`SELECT name, city_slug, slug, last_verified_at FROM venues WHERE ${scope} AND (last_verified_at IS NULL OR last_verified_at < now() - interval '12 months') ORDER BY last_verified_at NULLS FIRST LIMIT 25`),
  ])
  // Same rule as the live pages: only indexable venues count towards a specialist page.
  const byCity = new Map<string, Record<string, number>>()
  for (const r of matrix.rows) {
    if (!isVenueIndexable(r)) continue
    const c = byCity.get(r.city_slug) ?? { total: 0, ...Object.fromEntries(FACILITIES.map((f) => [f.key, 0])) }
    c.total++
    for (const f of FACILITIES) if (f.test(r)) c[f.key]++
    byCity.set(r.city_slug, c)
  }
  const matrixRows = [...byCity.entries()].sort((a, b) => b[1].total - a[1].total).map(([city_slug, c]) => ({ city_slug, ...c }))
  return { types: types.rows, fields: fields.rows[0], matrix: matrixRows as Array<{ city_slug: string } & Record<string, number>>, dupMeta: dupMeta.rows[0], stale: stale.rows }
}

function classify(url: string): string {
  const p = new URL(url).pathname
  if (p.startsWith('/blog/')) return 'Blog posts'
  if (p.startsWith('/soft-play/county/')) return 'County pages'
  if (/^\/soft-play\/[^/]+\/page\/\d+$/.test(p)) return 'Hub pagination'
  if (/^\/soft-play\/[^/]+\/area\//.test(p)) return 'London area pages'
  if (/^\/soft-play\/[^/]+\/(toddler|birthday-parties|sen-friendly)$/.test(p)) return 'Specialist location pages'
  if (/^\/soft-play\/[^/]+$/.test(p)) return 'Town and city pages'
  if (/^\/soft-play\/[^/]+\/[^/]+$/.test(p)) return 'Venue pages'
  return 'National, tools and static pages'
}

export default async function AdminSeoPage() {
  const store = await cookies()
  if (!verifyAdminSessionToken(store.get('admin_session')?.value)) return <AdminSeoLogin />

  let data: Awaited<ReturnType<typeof loadData>> | null = null
  let error = ''
  try {
    data = await loadData()
  } catch (e) {
    error = e instanceof Error ? e.message : 'Database unavailable'
  }

  const urls = await sitemap()
  const byKind = new Map<string, number>()
  for (const u of urls) byKind.set(classify(u.url), (byKind.get(classify(u.url)) ?? 0) + 1)
  const priced = await getPricedVenues()
  const seasonal = upcomingMoments(new Date(), 150)
  const posts = blogPosts.length
  const noindexPosts = blogPosts.filter((p) => p.noindex).length
  const recent = [...blogPosts].sort((a, b) => b.dateModified.localeCompare(a.dateModified)).slice(0, 8)

  const eligible = FACILITIES.map((f) => ({
    ...f,
    towns: data ? data.matrix.filter((r) => r[f.key] >= MIN_SPECIALIST).length : 0,
  }))

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 text-slate-800">
      <div className="flex items-baseline justify-between">
        <h1 className="text-2xl font-bold">SEO dashboard</h1>
        <Link href="/admin" className="text-sm text-purple-700 hover:underline">← Admin</Link>
      </div>
      {error && <p className="mt-4 rounded bg-red-50 p-3 text-sm text-red-700">Database error: {error}. Venue figures are unavailable.</p>}

      <section className="mt-6">
        <h2 className="text-lg font-semibold">Indexable URLs in the sitemap: {urls.length.toLocaleString()}</h2>
        <ul className="mt-2 grid gap-2 sm:grid-cols-3 lg:grid-cols-4">
          {[...byKind.entries()].sort((a, b) => b[1] - a[1]).map(([k, n]) => (
            <li key={k} className="rounded border border-slate-200 bg-white p-3 text-sm"><div className="text-2xl font-bold">{n}</div>{k}</li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-slate-500">
          Blog: {posts} posts ({noindexPosts} noindexed). National hubs: {HUB_SLUGS.length} ({HUB_SLUGS.map((s) => hubPath(s)).join(', ')}). Venues with a checked price: {priced.length}.
        </p>
      </section>

      {data && (
        <>
          <section className="mt-8">
            <h2 className="text-lg font-semibold">Venues by type (active)</h2>
            <p className="mt-1 text-sm">{data.types.map((t) => `${t.t}: ${t.n}`).join(' · ')}</p>
          </section>

          <section className="mt-8">
            <h2 className="text-lg font-semibold">Data completeness: {data.fields.total} listed soft play venues</h2>
            <table className="mt-2 w-full max-w-xl text-sm">
              <tbody>
                {FIELDS.map((f, i) => (
                  <tr key={f.label} className="border-t border-slate-100">
                    <td className="py-1">{f.label}</td>
                    <td className="py-1 text-right">{data!.fields[`f${i}`]}</td>
                    <td className="py-1 text-right text-slate-500">{pct(data!.fields[`f${i}`], data!.fields.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-2 text-xs text-slate-500">
              Duplicate meta descriptions: {data.dupMeta.groups} texts shared by {data.dupMeta.rows} venues.
            </p>
          </section>

          <section className="mt-8">
            <h2 className="text-lg font-semibold">Specialist page eligibility (≥{MIN_SPECIALIST} indexable venues with the facility confirmed)</h2>
            <ul className="mt-2 grid gap-2 sm:grid-cols-3 lg:grid-cols-5">
              {eligible.map((f) => (
                <li key={f.key} className="rounded border border-slate-200 bg-white p-3 text-sm">
                  <div className="text-2xl font-bold">{f.towns}</div>
                  {f.label} {f.live ? <span className="text-xs text-green-700">(live: /{f.live})</span> : <span className="text-xs text-slate-500">(no page yet)</span>}
                </li>
              ))}
            </ul>
            <details className="mt-3">
              <summary className="cursor-pointer text-sm text-purple-700">Town × facility matrix ({data.matrix.length} towns)</summary>
              <div className="mt-2 overflow-x-auto">
                <table className="text-xs">
                  <thead>
                    <tr className="text-left text-slate-500">
                      <th className="pr-3">Town</th><th className="pr-3">All</th>
                      {FACILITIES.map((f) => <th key={f.key} className="pr-3">{f.label}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {data.matrix.map((r) => (
                      <tr key={r.city_slug} className="border-t border-slate-100">
                        <td className="pr-3"><Link href={`/soft-play/${r.city_slug}`} className="hover:underline">{getCityBySlug(r.city_slug)?.name ?? r.city_slug}</Link></td>
                        <td className="pr-3">{r.total}</td>
                        {FACILITIES.map((f) => (
                          <td key={f.key} className={`pr-3 ${r[f.key] >= MIN_SPECIALIST ? 'font-semibold text-green-700' : r[f.key] ? '' : 'text-slate-300'}`}>{r[f.key]}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>
          </section>

          <section className="mt-8">
            <h2 className="text-lg font-semibold">Oldest verification dates</h2>
            <ul className="mt-2 text-sm">
              {data.stale.length === 0 && <li className="text-slate-500">Every listed venue was verified in the last 12 months.</li>}
              {data.stale.map((v) => (
                <li key={`${v.city_slug}/${v.slug}`}>
                  <Link href={`/soft-play/${v.city_slug}/${v.slug}`} className="text-purple-700 hover:underline">{v.name}</Link>{' '}
                  <span className="text-slate-500">{v.last_verified_at ? new Date(v.last_verified_at).toISOString().slice(0, 10) : 'never'}</span>
                </li>
              ))}
            </ul>
          </section>
        </>
      )}

      <section className="mt-8">
        <h2 className="text-lg font-semibold">Upcoming seasonal opportunities</h2>
        <table className="mt-2 w-full text-sm">
          <thead><tr className="text-left text-slate-500"><th>Moment</th><th>Starts</th><th>Content live by</th><th>Existing guides</th><th>Needs</th></tr></thead>
          <tbody>
            {seasonal.map((m) => (
              <tr key={m.key} className="border-t border-slate-100 align-top">
                <td className="py-1 pr-2">{m.label}{m.datesVary && <span className="block text-xs text-amber-700">dates vary by council</span>}</td>
                <td className="py-1 pr-2">{m.start.toISOString().slice(0, 10)} ({m.daysToStart}d)</td>
                <td className="py-1 pr-2">{m.publishBy.toISOString().slice(0, 10)}</td>
                <td className="py-1 pr-2">{m.guides.length ? m.guides.map((g) => <Link key={g} href={`/blog/${g}`} className="block text-purple-700 hover:underline">{g}</Link>) : <span className="text-red-600">none</span>}</td>
                <td className="py-1 text-xs text-slate-600">{m.needs}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-semibold">Recently updated guides</h2>
        <ul className="mt-2 text-sm">
          {recent.map((p) => (
            <li key={p.slug}><Link href={`/blog/${p.slug}`} className="text-purple-700 hover:underline">{p.title}</Link> <span className="text-slate-500">{p.dateModified.slice(0, 10)}{p.noindex ? ' · noindex' : ''}</span></li>
          ))}
        </ul>
      </section>

      <section className="mt-8 rounded border border-slate-200 bg-white p-4">
        <h2 className="text-lg font-semibold">Search Console opportunities (CSV)</h2>
        <p className="mt-1 text-sm text-slate-600">
          Search Console isn’t connected by API. Export Performance → Queries or Pages as CSV and open the file here. It is read in your browser and not stored.
        </p>
        <div className="mt-3"><GscCsvAnalyzer /></div>
      </section>
    </main>
  )
}
