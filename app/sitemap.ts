import { MetadataRoute } from 'next'
import { getAllCitySlugs, getCityBySlug, filters } from '@/lib/venues'
import { getPool } from '@/lib/pool'
import { getAllStaticTownSlugs, getStaticVenuesByTown } from '@/lib/staticVenues'
import { blogPosts } from '@/lib/blogPosts'
import { redirectFor } from '@/lib/redirects'
import { getVenueCounts } from '@/lib/venueCounts'
import { isVenueIndexable, staticVenueFacts, VENUE_FACT_COLUMNS, VENUE_FACT_COUNTS_SQL, getHubStates, filterIndexableFromCounts } from '@/lib/indexing'
// NOTE: hub pagination (?page=2+) is noindex,follow with a canonical to page 1
// (see app/soft-play/[city]/page.tsx), so it is deliberately not listed here —
// the same rule as the noindex /open-now filter pages below.
import { getHubGuide } from '@/lib/hubGuides'
import { getLondonAreaGuide } from '@/lib/londonAreaGuides'
import { getLondonAreaHubs, londonAreaPath } from '@/lib/londonAreaHubs'
import { HUB_SLUGS, hubPath } from '@/lib/categoryHubs'
import { COUNTIES, MIN_COUNTY_VENUES, countyFor, countyPath } from '@/lib/counties'
import { isVisibleVenueType } from '@/lib/venueTypes'

// Paths that 301 elsewhere (data/redirects.json, served by proxy.ts) are never
// listed — submitting a URL that immediately redirects is the same mixed signal as
// submitting a noindex one. A DB row whose URL redirects to another venue page is a
// venue moved by a migration that has not hit the DB yet: list where it now lives.
const isVenuePath = (p: string) => p.split('/').length === 4

// `npm run build` sets SOFTPLAY_STATIC_BUILD=1, which skips the DB. A sitemap
// prerendered that way lists whatever slugs the static export holds — and the
// export had drifted from the DB, so ~320 sitemap URLs were 404s. Rendering on
// request makes the DB (the thing venue pages actually 404 against) the source
// of truth; the static export is only a fallback when the DB is unreachable.
export const dynamic = 'force-dynamic'

/** A usable Date, or undefined — never "now" as a stand-in for "unknown". */
function toDate(value: unknown): Date | undefined {
  if (!value) return undefined
  const d = value instanceof Date ? value : new Date(value as string)
  return Number.isNaN(d.getTime()) ? undefined : d
}

function later(a: Date | undefined, b: Date | undefined): Date | undefined {
  if (!a) return b
  if (!b) return a
  return a.getTime() >= b.getTime() ? a : b
}

/**
 * Every URL we want indexed, each with a lastmod that means something. A
 * sitemap whose lastmod is "now" on every fetch teaches Google to ignore it, so:
 *   venues         their own updated_at (DB) / last-verified date (static export)
 *   hubs, their    the most recent change among the hub's venues
 *     pages, filters
 *   blog posts     the post's dateModified
 *   homepage       the most recent change anywhere
 *   static pages   no lastmod (we don't track when they change)
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://www.softplaynearme.co.uk'

  const dbCities = getAllCitySlugs()
  const staticTowns = getAllStaticTownSlugs()
  const allCities = [...new Set([...dbCities, ...staticTowns])]

  // ── Venues (DB first, then anything only in the static export) ──────────
  // Pages the venue template noindexes (isVenueIndexable) are left out so we
  // never submit a URL that carries a noindex directive.
  const venueEntries: MetadataRoute.Sitemap = []
  const addedVenueKeys = new Set<string>()
  const cityLastMod = new Map<string, Date>()
  let dbAvailable = false
  // County pages (lib/counties.ts): listed only with enough indexable venues, same rule as the page.
  const countyVenues = new Map<string, number>()
  const countyLastMod = new Map<string, Date>()
  const bumpCity = (citySlug: string, d: Date | undefined) => {
    const merged = later(cityLastMod.get(citySlug), d)
    if (merged) cityLastMod.set(citySlug, merged)
  }

  try {
    const pool = getPool()
    const client = await pool.connect()
    try {
      // The columns lib/indexing.ts reads, so this list and the page's robots tag agree.
      // venue_pricing / venue_sessions may be missing on an old DB: then count none.
      let result
      try {
        result = await client.query(`SELECT v.city_slug, v.slug, v.updated_at, v.ons_district, v.ons_county, ${VENUE_FACT_COLUMNS}, ${VENUE_FACT_COUNTS_SQL} FROM venues v WHERE v.is_active = true`)
      } catch {
        result = await client.query(`SELECT v.city_slug, v.slug, v.updated_at, v.ons_district, v.ons_county, ${VENUE_FACT_COLUMNS}, 0 AS price_rows, 0 AS session_rows FROM venues v WHERE v.is_active = true`)
      }

      dbAvailable = true
      for (const venue of result.rows) {
        const updated = toDate(venue.updated_at)
        bumpCity(venue.city_slug, updated)

        if (!isVenueIndexable(venue)) continue // same rule as the page's noindex (lib/indexing.ts)
        const county = isVisibleVenueType(venue.venue_type) ? countyFor(venue) : undefined
        if (county) {
          countyVenues.set(county.slug, (countyVenues.get(county.slug) ?? 0) + 1)
          const merged = later(countyLastMod.get(county.slug), updated)
          if (merged) countyLastMod.set(county.slug, merged)
        }

        const listed = `/soft-play/${venue.city_slug}/${venue.slug}`
        const moved = redirectFor(listed)
        if (moved && !isVenuePath(moved)) continue // retired/merged into a hub page
        const path = moved ?? listed
        const key = path.slice('/soft-play/'.length)
        if (addedVenueKeys.has(key)) continue

        addedVenueKeys.add(key)
        venueEntries.push({
          url: `${baseUrl}${path}`,
          lastModified: updated,
          changeFrequency: 'weekly',
          priority: 0.7,
        })
      }
    } finally {
      client.release()
    }
  } catch {
    // DB unavailable - will use static data below
  }

  // Only when the DB could not be read. If it answered, it is authoritative:
  // a venue absent from it is renamed, merged or deactivated and its page 404s
  // or redirects, so the static export must not resurrect it here.
  for (const townSlug of dbAvailable ? [] : staticTowns) {
    for (const venue of getStaticVenuesByTown(townSlug)) {
      const verified = toDate(venue.lastVerified)
      bumpCity(townSlug, verified)

      const key = `${townSlug}/${venue.slug}`
      const path = `/soft-play/${townSlug}/${venue.slug}`
      if (!isVenueIndexable(staticVenueFacts(venue))) continue // same rule as the page
      if (!addedVenueKeys.has(key) && !redirectFor(path)) {
        venueEntries.push({
          url: `${baseUrl}${path}`,
          // The venue's last-verified date, so Google knows when its data changed
          lastModified: verified,
          changeFrequency: 'weekly',
          priority: 0.7,
        })
      }
    }
  }

  // ── Blog ────────────────────────────────────────────────────────────────
  const blogEntries: MetadataRoute.Sitemap = []
  let blogLastMod: Date | undefined
  for (const post of blogPosts) {
    // Skip noindexed guides for the same reason we skip thin venue pages:
    // submitting a URL that carries a noindex directive is a mixed signal.
    if (post.noindex) continue
    const modified = toDate(post.dateModified)
    blogLastMod = later(blogLastMod, modified)
    blogEntries.push({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: modified,
      changeFrequency: 'monthly',
      priority: 0.6,
    })
  }

  // ── London area sub-hubs (lib/londonAreaHubs.ts) ───────────────────────
  // A rewritten area guide (lib/londonAreaGuides.ts contentUpdated) is a change too.
  const londonAreaEntries: MetadataRoute.Sitemap = (await getLondonAreaHubs()).map((a) => {
    const guideUpdated = getLondonAreaGuide(a.slug)?.contentUpdated
    return {
      url: `${baseUrl}${londonAreaPath(a.slug)}`,
      lastModified: later(cityLastMod.get('london'), guideUpdated ? new Date(`${guideUpdated}T00:00:00Z`) : undefined),
      changeFrequency: 'weekly',
      priority: 0.8,
    }
  })

  // ── Hubs, their pages, and filter pages ─────────────────────────────────
  const counts = await getVenueCounts()
  const hubStates = await getHubStates()
  const hubEntries: MetadataRoute.Sitemap = []
  let siteLastMod: Date | undefined
  for (const city of allCities) {
    // Thin hubs (lib/indexing.ts) are noindex or redirect into a nearby hub: not listed.
    if (!hubStates[city]?.indexable) continue

    // A rewritten hub guide (lib/hubGuides.ts contentUpdated) is a change too.
    const guideUpdated = getHubGuide(city)?.contentUpdated
    const lastModified = later(cityLastMod.get(city), guideUpdated ? new Date(`${guideUpdated}T00:00:00Z`) : undefined)
    siteLastMod = later(siteLastMod, lastModified)

    hubEntries.push({
      url: `${baseUrl}/soft-play/${city}`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
    })

    // Pages 2+ of a hub's list are noindex,follow with a canonical to page 1,
    // so they are not listed — same rule as the noindex /open-now pages below.

    // Filter pages only exist for hubs in data/cities.json (FilterPageContent 404s for
    // static-export-only towns such as Derby or Chester), so only list those.
    const hasFilterPages = !!getCityBySlug(city)
    for (const filter of hasFilterPages ? filters : []) {
      // /open-now pages are noindex,follow (their result set is time-of-day
      // dependent, so they're never a stable, indexable URL) — listing a
      // noindex URL in the sitemap is a mixed signal to Google, same reason
      // thin venue pages are excluded above.
      if (filter.slug === 'open-now') continue
      // Same rule as the filter page's robots tag (lib/indexing.ts).
      if (!filterIndexableFromCounts(counts, hubStates, city, filter.slug as 'toddler' | 'birthday-parties' | 'sen-friendly' | 'with-cafe')) continue

      hubEntries.push({
        url: `${baseUrl}/soft-play/${city}/${filter.slug}`,
        lastModified,
        changeFrequency: 'weekly',
        priority: 0.7,
      })
    }
  }

  // ── Top-level pages ─────────────────────────────────────────────────────
  const topLevel: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: siteLastMod, changeFrequency: 'weekly', priority: 1 },
    { url: `${baseUrl}/soft-play`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/search`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/add-venue`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/about`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/contact`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/privacy`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/terms`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/blog`, lastModified: blogLastMod, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${baseUrl}/pricing`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/editorial-policy`, changeFrequency: 'yearly', priority: 0.3 },
    // Price comparison and tools (SEO programme wave 1, docs/SEO-PROGRAMME.md)
    { url: `${baseUrl}/soft-play-prices`, lastModified: siteLastMod, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/tools`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/tools/soft-play-cost-calculator`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/tools/party-cost-calculator`, changeFrequency: 'monthly', priority: 0.6 },
    // National category hubs (Phase 5)
    ...HUB_SLUGS.map((s) => ({ url: `${baseUrl}${hubPath(s)}`, lastModified: siteLastMod, changeFrequency: 'weekly' as const, priority: 0.8 })),
    // County pages. Without the DB we can't count their venues, so list them all (each has 30+).
    ...COUNTIES.filter((c) => !dbAvailable || (countyVenues.get(c.slug) ?? 0) >= MIN_COUNTY_VENUES).map((c) => ({
      url: `${baseUrl}${countyPath(c.slug)}`,
      lastModified: countyLastMod.get(c.slug),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
  ]

  return [...topLevel, ...blogEntries, ...hubEntries, ...londonAreaEntries, ...venueEntries]
}
