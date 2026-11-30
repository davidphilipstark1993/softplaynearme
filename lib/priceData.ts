/**
 * Published entry prices, for /soft-play-prices, the cost calculator and the admin SEO dashboard.
 *
 * Only prices with a traceable source are used: either a price note copied from the venue's own
 * prices page (pricing_hint, which usually carries its own date), or a row from the Nov 2026
 * top-30 verification pass. Prices picked up by keyword extraction alone (updated_by
 * 'enrich-all-websites', no note) are left out: that pass misread at least one figure.
 *
 * `price_from` is the lowest price the venue publishes for a child, which is often a baby or
 * off-peak price; `price_to` is the highest (often a peak price for an older child). Pages label
 * them that way and never present either as "the" price.
 */
import { getPool, STATIC_BUILD } from './pool'
import { getStaticTowns, getStaticVenuesByTown } from './staticVenues'
import { isVisibleVenueType, visibleVenueTypeSql } from './venueTypes'
import { isVenueIndexable } from './venueContent'
import { getCityBySlug } from './venues'

export interface PricedVenue {
  name: string
  slug: string
  citySlug: string
  cityName: string
  priceFrom: number
  priceTo: number | null
  note: string | null
  verifiedAt: string | null
  website: string | null
}

const VERIFIED_PASSES = ['phase17-01-top30-verified-enrichment']
const MIN_NOTE_LENGTH = 20

export function isTrustedPrice(row: { pricing_hint?: string | null; updated_by?: string | null }): boolean {
  if (row.pricing_hint && row.pricing_hint.trim().length >= MIN_NOTE_LENGTH) return true
  return !!row.updated_by && VERIFIED_PASSES.includes(row.updated_by)
}

const cityName = (slug: string) => getCityBySlug(slug)?.name ?? slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())

export async function getPricedVenues(): Promise<PricedVenue[]> {
  if (!STATIC_BUILD) {
    try {
      const { rows } = await getPool().query(
        `SELECT name, slug, city_slug, price_from, price_to, pricing_hint, updated_by, last_verified_at, website,
                completeness_score, venue_type
           FROM venues v
          WHERE v.is_active = true AND v.price_from IS NOT NULL AND ${visibleVenueTypeSql('v')}`,
      )
      return rows
        .filter((r) => isVenueIndexable(Number(r.completeness_score ?? 0), r.venue_type) && isTrustedPrice(r))
        .map((r) => ({
          name: r.name,
          slug: r.slug,
          citySlug: r.city_slug,
          cityName: cityName(r.city_slug),
          priceFrom: Number(r.price_from),
          priceTo: r.price_to != null ? Number(r.price_to) : null,
          note: r.pricing_hint?.trim() || null,
          verifiedAt: r.last_verified_at ? new Date(r.last_verified_at).toISOString().slice(0, 10) : null,
          website: r.website || null,
        }))
        .sort(byPrice)
    } catch (error) {
      console.error('[priceData] DB error:', error)
    }
  }
  return getStaticTowns()
    .flatMap((t) => getStaticVenuesByTown(t.slug))
    .filter((v) => isVisibleVenueType(v.venueType) && v.priceFrom != null && isTrustedPrice({ pricing_hint: v.pricingHint }))
    .map((v) => ({
      name: v.name,
      slug: v.slug,
      citySlug: v.townSlug,
      cityName: cityName(v.townSlug),
      priceFrom: Number(v.priceFrom),
      priceTo: v.priceTo != null ? Number(v.priceTo) : null,
      note: v.pricingHint?.trim() || null,
      verifiedAt: v.lastVerified || null,
      website: v.website || null,
    }))
    .sort(byPrice)
}

function byPrice(a: PricedVenue, b: PricedVenue) {
  return a.priceFrom - b.priceFrom || (a.priceTo ?? a.priceFrom) - (b.priceTo ?? b.priceFrom) || a.name.localeCompare(b.name)
}

export function median(values: number[]): number | null {
  if (!values.length) return null
  const s = [...values].sort((a, b) => a - b)
  const mid = Math.floor(s.length / 2)
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2
}

export interface PriceStats {
  count: number
  places: number
  /** Median of each venue's highest published child price (its "to" price, or "from" when only one is published). */
  medianTop: number | null
  /** Median of each venue's lowest published price. */
  medianFrom: number | null
  cheapestTop: number | null
  dearestTop: number | null
  /** Venues whose highest published child price is under £5 / £10. */
  topUnder5: number
  topUnder10: number
}

export function priceStats(venues: PricedVenue[]): PriceStats {
  const tops = venues.map((v) => v.priceTo ?? v.priceFrom).filter((n) => n > 0)
  return {
    count: venues.length,
    places: new Set(venues.map((v) => v.citySlug)).size,
    medianTop: median(tops),
    medianFrom: median(venues.map((v) => v.priceFrom)),
    cheapestTop: tops.length ? Math.min(...tops) : null,
    dearestTop: tops.length ? Math.max(...tops) : null,
    topUnder5: tops.filter((n) => n < 5).length,
    topUnder10: tops.filter((n) => n < 10).length,
  }
}

export const gbp = (n: number) => (n === 0 ? 'free' : `£${n.toFixed(2)}`)
