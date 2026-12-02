import { cache } from 'react'
import { trimMeta } from '@/lib/metaLength'
import Link from 'next/link'
import Image from 'next/image'
import { notFound, permanentRedirect } from 'next/navigation'
import { getHubState, getMergedInto, INDEXING } from '@/lib/indexing'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { isUsablePhotoUrl } from '@/lib/imageUtils'
import { getCityBySlug, getAllCitySlugs, getNearbyCities, filters, cities } from '@/lib/venues'
import { MapPin, Star, Coffee, Car, Baby, PartyPopper, Heart, Phone, Globe, Navigation, TrendingUp, CheckCircle2, Sparkles, Compass } from 'lucide-react'
import type { Metadata } from 'next'
import { getPool, STATIC_BUILD } from '@/lib/pool'
import { getStaticVenuesByTown, getStaticTownBySlug, getAllStaticTownSlugs, type StaticVenue } from '@/lib/staticVenues'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Breadcrumbs } from '@/components/layout/Breadcrumbs'
import { buildBreadcrumbSchema, buildFAQSchema, buildItemListSchema, buildCollectionPageSchema } from '@/lib/schema'
import { JsonLd } from '@/components/seo/JsonLd'
import { TrackPageEvent } from '@/components/analytics/TrackPageEvent'
import { getLocationContent } from '@/lib/locationContent'
import { getPostForCity, getPostsForCity } from '@/lib/blogPosts'
import { LocationIntro } from '@/components/location/LocationIntro'
import { dropUnsupportedClaims } from '@/lib/introClaims'
import { CuratedVenueSection } from '@/components/location/CuratedVenueSections'
import { HULL_CURATED_VENUES } from '@/data/hullCuratedVenues'
import { getCityOgImage } from '@/lib/cityImages'
import { formatAddressLine } from '@/lib/sanitize'
import { FilterSidebar, ActiveFilterBar } from '@/components/search/FilterSidebar'
import { NewsletterSignup } from '@/components/newsletter/NewsletterSignup'
import { AdSlot } from '@/components/ads/AdSlot'
import { isSoftPlayVenueType, isVisibleVenueType, VISIBLE_VENUE_TYPES, visibleVenueTypeSql } from '@/lib/venueTypes'
import { getCardQuote, formatLastVerified } from '@/lib/venueCardText'
import { isVerified } from '@/lib/plans'
import { FeaturedImpression } from '@/components/venue/FeaturedImpression'
import { LONDON_AREAS, getLondonAreaSlug } from '@/lib/londonAreas'
import { getLondonAreaHubs, londonAreaPath } from '@/lib/londonAreaHubs'
import { getCityVenueCount } from '@/lib/venueCounts'
import { computeCityStats, rankTopRated, smoothedRating, MIN_REVIEWS_FOR_TOP_RATED, RATING_PRIOR_MEAN } from '@/lib/cityStats'
import { buildCityIntro, buildCityFaqs } from '@/lib/cityContent'
import { isOpenNow } from '@/lib/utils'
import { buildCityMeta, buildOverrideMeta } from '@/lib/cityMeta'
import { hasStructuredHours } from '@/lib/venueFacts'
import { splitByLocality, groupNearbyByLocality, getLocality } from '@/lib/localities'
import { VENUES_PER_PAGE, totalPagesFor, parsePageParam, hubPagePath, pageWindow } from '@/lib/pagination'
import { NearbyTowns } from '@/components/location/NearbyTowns'
import { VenueCardFacts } from '@/components/venue/VenueCardFacts'
import { VenueComparisonTable } from '@/components/location/VenueComparisonTable'
import { HubGuide, NearbyHubs } from '@/components/location/HubGuide'
import { NearTown } from '@/components/location/NearTown'
import { COUNTIES, countyFor, countyPath } from '@/lib/counties'
import { hubCentre, rankNearest, THIN_HUB_MAX_VENUES, NEAREST_MAX_MILES, NEAREST_SHOW, type NearestCandidate } from '@/lib/nearestVenues'
import { getHubGuide, buildDataGuide, buildGuideTitle, buildAnswerFirst, composeGuideFaqs } from '@/lib/hubGuides'
import { listingBoost } from '@/lib/ownerData'

interface PageProps {
  params: Promise<{ city: string }>
  searchParams: Promise<{
    filter?: string    // legacy: links to SEO sub-pages
    search?: string
    age?: string        // comma-separated: under2, toddler
    facilities?: string // comma-separated: cafe, parking, sen, parties, outdoor
    price?: string      // single: under5 | 5to8 | over8
    special?: string    // comma-separated: open-now, wheelchair
    sort?: string
    area?: string       // London only: north-london, east-london, etc — see lib/londonAreas.ts
    page?: string       // 1-indexed pagination of the "All Venues" grid
  }>
}

export const revalidate = 3600

export async function generateStaticParams() {
  const dbSlugs = getAllCitySlugs()
  const staticSlugs = getAllStaticTownSlugs()
  const allSlugs = [...new Set([...dbSlugs, ...staticSlugs])]
  return allSlugs.map((city) => ({ city }))
}

const SITE_SUFFIX = ' | Soft Play Near Me'

/**
 * The root layout applies a `%s | Soft Play Near Me` title template, so a
 * plain string here gets that suffix appended automatically. Most
 * cityConfig.metaTitle values don't include it and rely on that. Hull's
 * approved title (2026-09) is required verbatim including the suffix
 * ("...| Soft Play Near Me"), which would otherwise double up
 * ("...| Soft Play Near Me | Soft Play Near Me") — `absolute` opts a single
 * title out of the parent template. Generic guard so any future city with
 * an explicit full title doesn't hit the same bug.
 */
function metadataTitle(metaTitle: string): string | { absolute: string } {
  return metaTitle.endsWith(SITE_SUFFIX) ? { absolute: metaTitle } : metaTitle
}

export async function generateMetadata({ params, searchParams }: PageProps): Promise<Metadata> {
  const { city } = await params
  const { filter, search, age, facilities, price, special, area, sort, page } = await searchParams
  const cityConfig = getCityBySlug(city)
  const staticTown = getStaticTownBySlug(city)

  if (!cityConfig && !staticTown) {
    // No suffix — the root layout's title template appends it. Never index a
    // not-found response, otherwise it inherits the root `index: true`.
    return { title: 'City Not Found', robots: { index: false, follow: false } }
  }

  // A guide hub can name its whole area ("Brighton & Hove") in its title and description.
  const name = getHubGuide(city)?.areaName || cityConfig?.name || staticTown?.name || city
  const county = cityConfig?.county || ''
  const baseUrl = 'https://www.softplaynearme.co.uk'

  // Title and description are generated from this city's real data, so they
  // never promise prices/hours/ages the venue cards can't show (lib/cityMeta.ts).
  // Stats describe the hub's own main list (nearby-town venues are counted in
  // their own section), so the title's "N Centres" matches the page's heading.
  const { core } = splitByLocality(city, await getCityVenuesAll(city))
  const cityStatsForMeta = computeCityStats(core.map(toStatsVenue))
  // Per-hub "near me" overrides (lib/cityMeta.ts) win over both the guide title and the generated one.
  const override = buildOverrideMeta(city, name, cityStatsForMeta)
  const meta = override ?? buildCityMeta(name, county, cityStatsForMeta)

  // Any filter / search / sort / area variation is a duplicate view of the same
  // venues: noindex,follow, canonical to the plain hub.
  const isVariation = !!(filter || search || age || facilities || price || special || area || sort)

  // Pagination: pages 2+ are the same hub's list split for browsing, not
  // distinct indexable pages. They are noindex,follow with a canonical to
  // page 1, and are not listed in the sitemap. Search Console 31 Aug–30 Nov
  // 2026 showed ?page=2 / ?page=3 URLs indexed for Swansea, Nottingham,
  // Cardiff, Leeds and Manchester, splitting the hub's ranking signals.
  // An out-of-range page number is not a page: noindex, canonical to page 1.
  const requested = parsePageParam(page)
  const totalPages = totalPagesFor(core.length)
  const pageNum = Math.min(requested, totalPages)
  const outOfRange = requested > totalPages

  // Hubs with an editorial guide (lib/hubGuides.ts) use the long-form title with the live N.
  const guideTitle = !override && getHubGuide(city) && !getHubGuide(city)?.keepGeneratedTitle && core.length > 0 ? buildGuideTitle(name, core.length, new Date().getFullYear()) : null
  const titleText = guideTitle ?? meta.title
  const title = pageNum > 1 ? `${titleText} – Page ${pageNum}` : titleText
  const description = pageNum > 1 ? trimMeta(`${meta.description} Page ${pageNum} of ${totalPages}.`) : meta.description
  const canonical = `${baseUrl}${isVariation || pageNum > 1 ? hubPagePath(city, 1) : hubPagePath(city, pageNum)}`
  // A hub with no soft play centre of its own (only family attractions) is not worth indexing yet.
  // Thin hubs (fewer than INDEXING.minHubVenues soft play venues) stay out of the index
  // until they grow; one close to a bigger hub redirects there instead (lib/indexing.ts).
  const hubState = await getHubState(city)
  const noindex = isVariation || outOfRange || pageNum > 1 || !hubState.indexable || !core.some((v) => isSoftPlayVenueType((v as { venue_type?: string | null }).venue_type))

  const ogImage = getCityOgImage(city)
  return {
    // Both the guide title and buildCityTitle() are complete titles; opt out of the "| Soft Play Near Me" template.
    title: { absolute: title },
    description,
    ...(noindex && { robots: { index: false, follow: true } }),
    openGraph: {
      title,
      description,
      url: canonical,
      type: 'website',
      siteName: 'Soft Play Near Me',
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
    alternates: {
      canonical,
    },
  }
}

interface Venue {
  id?: number
  name: string
  slug: string
  address: string
  postcode: string
  main_image_url?: string | null
  phone?: string
  website?: string
  description?: string
  cafe?: boolean
  parking?: boolean
  parties?: boolean
  toddler_area?: boolean
  baby_area?: boolean
  has_under_1s?: boolean
  sen_friendly?: boolean
  has_outdoor_play?: boolean
  wheelchair_access?: boolean
  price_from?: number | null
  price_to?: number | null
  age_range_min?: number | null
  age_range_max?: number | null
  age_ranges?: string[] | null
  opening_hours?: unknown
  opening_hours_text?: string | null
  avg_rating?: number
  review_count?: number
  mapsUrl?: string
  lat?: number | string | null
  lng?: number | string | null
  notes?: string
  isStatic?: boolean
  venue_type?: string | null
  review_snippet?: string | null
  last_verified_at?: string | null
  updated_at?: string | Date | null
  featured?: boolean
  featured_until?: string | null
  plan?: string
  plan_status?: string
  claimed_by_owner?: boolean
  ons_district?: string | null
  ons_county?: string | null
}

interface VenueFilters {
  filter?: string    // legacy category filter
  search?: string
  age?: string[]
  facilities?: string[]
  price?: string
  special?: string[]
  sort?: string
  area?: string       // London only — see lib/londonAreas.ts
}

function staticToDisplayVenue(sv: StaticVenue): Venue {
  return {
    // The id keys lib/localities venueOverrides; without it a DB-less render put Burgess
    // Hill and Henfield venues in Brighton & Hove's own list.
    id: sv.id,
    name: sv.name,
    slug: sv.slug,
    address: sv.address,
    postcode: sv.postcode,
    phone: sv.phone || undefined,
    website: sv.website || undefined,
    description: sv.description || sv.notes || undefined,
    mapsUrl: sv.mapsUrl || undefined,
    avg_rating: sv.rating ?? undefined,
    review_count: sv.reviewCount ?? undefined,
    cafe: sv.cafe ?? false,
    parking: sv.parking ?? false,
    parties: sv.parties ?? false,
    toddler_area: sv.toddlerArea ?? false,
    baby_area: sv.babyArea ?? false,
    has_under_1s: sv.babyArea ?? false, // approximate: babyArea covers under 2s
    sen_friendly: sv.senFriendly ?? false,
    has_outdoor_play: sv.hasOutdoorPlay ?? false,
    wheelchair_access: sv.wheelchairAccess ?? false,
    price_from: sv.priceFrom ?? null,
    price_to: sv.priceTo ?? null,
    opening_hours_text: sv.openingHoursText || null,
    isStatic: true,
    last_verified_at: sv.lastVerified || undefined,
    featured: sv.featured ?? false,
    venue_type: sv.venueType ?? null,
    ons_district: sv.onsDistrict ?? null,
    ons_county: sv.onsCounty ?? null,
  }
}

/**
 * "Sort by rating": featured placements first (as before), then by a smoothed
 * score so a 5.0 from two reviews can't outrank a 4.6 from hundreds, then name.
 * Unrated venues come last. See smoothedRating in lib/cityStats.ts.
 */
function sortByRating(list: Venue[]): Venue[] {
  // Claimed and more complete listings get a small tie-breaker (at most 0.2 of a smoothed
  // star, lib/ownerData.ts listingBoost): it reorders similarly rated venues but never lifts a
  // venue over a clearly better-rated one. Unrated venues stay last.
  const score = (v: Venue) => {
    const r = smoothedRating(v.avg_rating, v.review_count)
    return r === null ? -1 : r + listingBoost(v as { claimed_by_owner?: boolean | null; owner_completeness?: number | null })
  }
  return [...list].sort(
    (a, b) =>
      Number(!!b.featured) - Number(!!a.featured) ||
      score(b) - score(a) ||
      a.name.localeCompare(b.name)
  )
}

async function getVenues(citySlug: string, opts: VenueFilters = {}): Promise<Venue[]> {
  const { filter, search, age = [], facilities = [], price = '', special = [], sort = 'rating', area = '' } = opts
  // London-only postcode-based area filter — not a DB column, so it's
  // applied as a post-fetch filter uniformly across both the live-DB and
  // static-fallback paths below rather than in SQL.
  const applyAreaFilter = (list: Venue[]): Venue[] =>
    citySlug === 'london' && area
      ? list.filter((v) => getLondonAreaSlug(v.postcode) === area)
      : list
  try {
    const pool = getPool()
    const client = await pool.connect()

    try {
      let query = `
        SELECT v.*,
               COALESCE(NULLIF(COALESCE(AVG(r.rating), 0), 0), v.rating::numeric) as avg_rating,
               CASE WHEN COUNT(r.id) > 0 THEN COUNT(r.id) ELSE COALESCE(v.reviews_count, 0) END as review_count
        FROM venues v
        LEFT JOIN reviews r ON r.venue_id = v.id AND r.approved = true
        WHERE v.city_slug = $1 AND v.is_active = true
      `
      const params: (string | boolean)[] = [citySlug]

      // Category scope: the main A-Z listing shows genuine soft play venues
      // only. Non-soft-play venues (trampoline parks, play farms, park
      // playgrounds, other family attractions — see lib/venueTypes.ts) are
      // tagged via venue_type and surfaced instead through the dedicated
      // "other" filter tab, rather than diluting every other view.
      if (filter === 'other') {
        query += ` AND v.venue_type IS NOT NULL AND v.venue_type NOT IN ('${VISIBLE_VENUE_TYPES.join("','")}')`
      } else {
        query += ` AND ${visibleVenueTypeSql()}`
      }

      // Legacy category filter (from SEO sub-pages)
      if (filter === 'cafe') query += ` AND v.cafe = true`
      else if (filter === 'parking') query += ` AND v.parking = true`
      else if (filter === 'parties') query += ` AND v.parties = true`
      else if (filter === 'toddler') query += ` AND v.toddler_area = true`
      else if (filter === 'sen') query += ` AND v.sen_friendly = true`

      // Age group filters
      if (age.includes('under2')) query += ` AND (v.baby_area = true OR v.has_under_1s = true)`
      if (age.includes('toddler')) query += ` AND v.toddler_area = true`

      // Facility filters
      if (facilities.includes('cafe')) query += ` AND v.cafe = true`
      if (facilities.includes('parking')) query += ` AND v.parking = true`
      if (facilities.includes('sen')) query += ` AND v.sen_friendly = true`
      if (facilities.includes('parties')) query += ` AND v.parties = true`
      if (facilities.includes('outdoor')) query += ` AND v.has_outdoor_play = true`

      // Price range filters
      if (price === 'under5') query += ` AND v.price_from IS NOT NULL AND v.price_from < 5`
      else if (price === '5to8') query += ` AND v.price_from IS NOT NULL AND v.price_from >= 5 AND v.price_from <= 8`
      else if (price === 'over8') query += ` AND v.price_from IS NOT NULL AND v.price_from > 8`

      // Special filters
      if (special.includes('wheelchair')) query += ` AND v.wheelchair_access = true`

      // Text search
      if (search) {
        params.push(`%${search}%`)
        query += ` AND (v.name ILIKE $${params.length} OR v.description ILIKE $${params.length})`
      }

      // Sort
      const sortMap: Record<string, string> = {
        // 'rating' is ordered in JS after the query (sortByRating) so it can use
        // the same smoothed score as everything else; the DB just needs a stable
        // base order here.
        rating: 'v.name ASC',
        price_low: 'v.price_from ASC NULLS LAST, avg_rating DESC NULLS LAST',
        price_high: 'v.price_to DESC NULLS LAST, avg_rating DESC NULLS LAST',
        name: 'v.name ASC',
      }
      // Featured (Premium/Bespoke) venues surface first regardless of sort —
      // but only while any sponsored placement is still within its
      // featured_until expiry (NULL means indefinite).
      query += ` GROUP BY v.id ORDER BY (v.featured AND (v.featured_until IS NULL OR v.featured_until > NOW())) DESC, ${sortMap[sort] ?? sortMap.rating}`

      const result = await client.query(query, params)

      let venues: Venue[] = result.rows.map((row: Venue) => ({
        ...row,
        featured: !!row.featured && (!row.featured_until || new Date(row.featured_until) > new Date()),
      }))
      if (sort === 'rating') venues = sortByRating(venues)
      if (special.includes('open-now') && venues.length > 0) {
        // Venues with no structured hours are never "open now" — isOpenNow()
        // is false for them rather than guessing.
        venues = venues.filter((v) => isOpenNow(v.opening_hours as Record<string, unknown>))
      }
      // The query succeeded, so the DB is authoritative even when it returns
      // nothing (e.g. every venue in a city deactivated, or a filter that
      // matches none). Falling through to the static export here used to
      // resurrect venues the DB had removed and made hub counts disagree with
      // the homepage.
      // Exception: no filters applied and the hub has no active rows at all (a hub added
      // to the site before its venues were moved in the DB). Use the export for it.
      const unfiltered = !filter && !search && !age.length && !facilities.length && !price && !special.length && !area
      if (venues.length === 0 && unfiltered && getStaticVenuesByTown(citySlug).length > 0) {
        // fall through to the static export below
      } else {
        return applyAreaFilter(venues)
      }
    } finally {
      client.release()
    }
  } catch (error) {
    // Static builds skip the DB on purpose — don't log once per page for that.
    if (!STATIC_BUILD) {
      console.error('Database unavailable, falling back to static data:', error)
    }
  }

  // Static data fallback (DB unreachable, or SOFTPLAY_STATIC_BUILD=1) with
  // client-side filtering
  const staticVenues = getStaticVenuesByTown(citySlug)
  let venues = staticVenues.map(staticToDisplayVenue)

  // Category scope: mirror the live-DB query's venue_type inclusion/exclusion
  // above — this branch runs at build time under SOFTPLAY_STATIC_BUILD, so
  // without this filter every static production build would show excluded
  // categories (park playgrounds, mobile hire, retail, etc.) in the main
  // listing regardless of the DB-side fix.
  venues =
    filter === 'other'
      ? venues.filter((v) => v.venue_type != null && !(VISIBLE_VENUE_TYPES as readonly string[]).includes(v.venue_type))
      : venues.filter((v) => v.venue_type == null || (VISIBLE_VENUE_TYPES as readonly string[]).includes(v.venue_type))

  if (filter === 'toddler') venues = venues.filter((v) => v.toddler_area)
  if (filter === 'sen') venues = venues.filter((v) => v.sen_friendly)
  if (filter === 'cafe') venues = venues.filter((v) => v.cafe)
  if (filter === 'parking') venues = venues.filter((v) => v.parking)
  if (filter === 'parties') venues = venues.filter((v) => v.parties)

  if (age.includes('under2')) venues = venues.filter((v) => v.baby_area || v.has_under_1s)
  if (age.includes('toddler')) venues = venues.filter((v) => v.toddler_area)
  if (facilities.includes('cafe')) venues = venues.filter((v) => v.cafe)
  if (facilities.includes('parking')) venues = venues.filter((v) => v.parking)
  if (facilities.includes('sen')) venues = venues.filter((v) => v.sen_friendly)
  if (facilities.includes('parties')) venues = venues.filter((v) => v.parties)
  if (facilities.includes('outdoor')) venues = venues.filter((v) => v.has_outdoor_play)
  if (price === 'under5') venues = venues.filter((v) => v.price_from != null && v.price_from < 5)
  if (price === '5to8') venues = venues.filter((v) => v.price_from != null && v.price_from >= 5 && v.price_from <= 8)
  if (price === 'over8') venues = venues.filter((v) => v.price_from != null && v.price_from > 8)
  if (special.includes('wheelchair')) venues = venues.filter((v) => v.wheelchair_access)
  // The static export only carries free-text hours, which can't be checked
  // against the clock — so without the DB nothing can honestly be "open now".
  if (special.includes('open-now')) venues = venues.filter((v) => isOpenNow(v.opening_hours as Record<string, unknown> | null))

  if (search) {
    const q = search.toLowerCase()
    venues = venues.filter(
      (v) =>
        v.name.toLowerCase().includes(q) ||
        (v.description && v.description.toLowerCase().includes(q))
    )
  }

  if (sort === 'price_low') venues.sort((a, b) => (a.price_from ?? Infinity) - (b.price_from ?? Infinity))
  else if (sort === 'name') venues.sort((a, b) => a.name.localeCompare(b.name))
  else venues = sortByRating(venues) // default; the static fallback used to be left in file order

  // Featured (Premium/Bespoke) venues surface first regardless of sort —
  // stable sort preserves the ordering above as the secondary key, matching
  // the `ORDER BY v.featured DESC, ...` behaviour of the live-DB query.
  venues.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))

  return applyAreaFilter(venues)
}

/** Unfiltered venue list for a city, shared (per request) by metadata and page. */
const getCityVenuesAll = cache(async (citySlug: string): Promise<Venue[]> => getVenues(citySlug, {}))

/** Narrow a display venue to the shape lib/cityStats.ts works on. */
function toStatsVenue(v: Venue) {
  return {
    name: v.name,
    slug: v.slug,
    avg_rating: v.avg_rating ?? null,
    review_count: v.review_count ?? null,
    toddler_area: v.toddler_area,
    baby_area: v.baby_area,
    sen_friendly: v.sen_friendly,
    parties: v.parties,
    price_from: v.price_from,
    price_to: v.price_to,
    age_range_min: v.age_range_min,
    age_range_max: v.age_range_max,
    age_ranges: v.age_ranges,
    opening_hours: v.opening_hours,
    opening_hours_text: v.opening_hours_text,
    last_verified_at: v.last_verified_at,
  }
}

interface SponsoredVenue {
  id: number
  name: string
  slug: string
}

/**
 * Bespoke-plan sponsored slot for a specific city page (distinct from the
 * homepage slot in app/page.tsx) — admin-placed via ad_placements.city_pages,
 * e.g. {"city_pages": ["london"]}. Live-DB only; degrades to empty on
 * static builds like the homepage equivalent, so it just doesn't render
 * rather than erroring.
 */
async function getSponsoredCityVenues(citySlug: string): Promise<SponsoredVenue[]> {
  try {
    const pool = getPool()
    const result = await pool.query<SponsoredVenue>(
      `SELECT id, name, slug FROM venues
       WHERE city_slug = $1 AND is_active = true AND ad_placements -> 'city_pages' ? $1
       ORDER BY RANDOM()
       LIMIT 3`,
      [citySlug]
    )
    return result.rows
  } catch {
    return []
  }
}

/**
 * Soft play venues filed under OTHER hubs within NEAREST_MAX_MILES of a point, for the
 * "More soft play near X" list on thin hubs (lib/nearestVenues.ts ranks and filters).
 * Live DB with a bounding box; static export when the DB is skipped or down.
 */
type NearestRow = NearestCandidate & { id?: number; postcode?: string | null }
async function getVenuesNearPoint(citySlug: string, centre: { lat: number; lng: number }): Promise<NearestRow[]> {
  const dLat = (NEAREST_MAX_MILES * 1.1) / 69
  const dLng = dLat / Math.cos((centre.lat * Math.PI) / 180)
  try {
    const pool = getPool()
    const { rows } = await pool.query<NearestRow>(
      `SELECT v.id, v.name, v.slug, v.city_slug, v.lat, v.lng, v.postcode, v.venue_type
       FROM venues v
       WHERE v.is_active = true AND v.city_slug <> $1 AND ${visibleVenueTypeSql('v')}
         AND v.lat BETWEEN $2 AND $3 AND v.lng BETWEEN $4 AND $5`,
      [citySlug, centre.lat - dLat, centre.lat + dLat, centre.lng - dLng, centre.lng + dLng]
    )
    return rows
  } catch {
    return getAllStaticTownSlugs().flatMap((t) =>
      getStaticVenuesByTown(t).map((v) => ({ id: v.id, name: v.name, slug: v.slug, city_slug: v.townSlug, lat: v.lat, lng: v.lng, postcode: v.postcode, venue_type: v.venueType ?? null }))
    )
  }
}

export default async function CityPage({ params, searchParams }: PageProps) {
  const { city } = await params
  const { filter, search, age: ageParam, facilities: facilitiesParam, price, special: specialParam, sort, area, page: pageParam } = await searchParams
  const cityConfig = getCityBySlug(city)
  const staticTown = getStaticTownBySlug(city)

  if (!cityConfig && !staticTown) {
    notFound()
  }

  // A thin hub within INDEXING.hubMergeRadiusKm of an indexable hub is listed there
  // (see mergedGroups below). Recomputed from live counts: it stops redirecting as soon
  // as it has enough venues of its own.
  const hubState = await getHubState(city)
  if (hubState.mergeInto) permanentRedirect(`/soft-play/${hubState.mergeInto}`)

  const displayName = cityConfig?.name || staticTown?.name || city
  const county = cityConfig?.county || ''
  const nearbyAreas = cityConfig?.nearbyAreas || []

  const age = (ageParam || '').split(',').filter(Boolean)
  const facilities = (facilitiesParam || '').split(',').filter(Boolean)
  const special = (specialParam || '').split(',').filter(Boolean)

  const fetchedVenues = await getVenues(city, { filter, search, age, facilities, price, special, sort, area })
  // Main list = the hub's own town. Venues in surrounding towns (Hessle,
  // Cottingham… for Hull) go in the separate Nearby section instead of being
  // listed twice. The 'other family activities' view isn't split.
  const { core: venues, nearby: nearbyVenues } =
    filter === 'other' ? { core: fetchedVenues, nearby: [] as typeof fetchedVenues } : splitByLocality(city, fetchedVenues)
  // Unfiltered venue total for this city, from the same helper the homepage
  // cards and meta descriptions use (lib/venueCounts.ts).
  const cityVenueCount = await getCityVenueCount(city)
  // "Open Now" only works for venues with structured hours. If none of this
  // city's venues have any, offering the filter would just return nothing (or,
  // worse, imply an answer) — hide it instead.
  const allCityVenues = await getCityVenuesAll(city)
  const openNowAvailable = allCityVenues.some((v) => hasStructuredHours(v.opening_hours))
  // A category link only shows when its page has enough venues to be indexed (lib/indexing.ts).
  const coreForFilters = splitByLocality(city, allCityVenues).core
  const filterSupport: Record<string, number> = {
    toddler: coreForFilters.filter((v) => v.toddler_area).length,
    'birthday-parties': coreForFilters.filter((v) => v.parties).length,
    'sen-friendly': coreForFilters.filter((v) => v.sen_friendly).length,
    'with-cafe': coreForFilters.filter((v) => v.cafe).length,
  }
  // Filter pages exist only for configured cities (FilterPageContent 404s otherwise),
  // so static-only towns (Chester, Exeter …) must not link to them.
  const visibleFilters = !cityConfig ? [] : filters.filter(
    (f) => (f.slug !== 'open-now' || openNowAvailable) && (!(f.slug in filterSupport) || (hubState.indexable && filterSupport[f.slug] >= INDEXING.minFilterVenues))
  )
  const nearbyCities = cityConfig ? getNearbyCities(city) : []
  // County pages holding at least 2 of this hub's venues (a hub can straddle a county line).
  const countyHits = new Map<string, number>()
  for (const v of allCityVenues) {
    const c = isVisibleVenueType(v.venue_type) ? countyFor(v) : undefined
    if (c) countyHits.set(c.slug, (countyHits.get(c.slug) ?? 0) + 1)
  }
  const hubCounties = COUNTIES.filter((c) => (countyHits.get(c.slug) ?? 0) >= 2)
    .sort((a, b) => (countyHits.get(b.slug) ?? 0) - (countyHits.get(a.slug) ?? 0))

  // Pagination — see VENUES_PER_PAGE above for why. Clamp to the real last
  // page so an out-of-range ?page= doesn't render an empty grid.
  const totalPages = totalPagesFor(venues.length)
  const pageNum = Math.min(parsePageParam(pageParam), totalPages)
  const pagedVenues = venues.slice((pageNum - 1) * VENUES_PER_PAGE, pageNum * VENUES_PER_PAGE)

  // Preserves every other active filter/sort param while only changing `page`
  // — used to build crawlable prev/next links.
  function buildPageHref(targetPage: number): string {
    const params = new URLSearchParams()
    if (filter) params.set('filter', filter)
    if (search) params.set('search', search)
    if (ageParam) params.set('age', ageParam)
    if (facilitiesParam) params.set('facilities', facilitiesParam)
    if (price) params.set('price', price)
    if (specialParam) params.set('special', specialParam)
    if (sort) params.set('sort', sort)
    if (area) params.set('area', area)
    if (targetPage > 1) params.set('page', String(targetPage))
    const qs = params.toString()
    return `/soft-play/${city}${qs ? `?${qs}` : ''}`
  }

  // Popular-areas counts for London — a second, unfiltered fetch so the area
  // pills always show true totals regardless of whatever filters are active.
  const londonAreaCounts: Record<string, number> = {}
  // Areas big enough for their own page (/soft-play/london/area/{area}); the rest stay as filters.
  const londonAreaPages = city === 'london' ? new Set((await getLondonAreaHubs()).map((a) => a.slug)) : new Set<string>()
  if (city === 'london') {
    const allLondonVenues = await getVenues('london', {})
    for (const v of allLondonVenues) {
      const slug = getLondonAreaSlug(v.postcode)
      if (slug) londonAreaCounts[slug] = (londonAreaCounts[slug] || 0) + 1
    }
  }

  // Use content generator for rich intros and FAQs
  const locationContent = getLocationContent(city, cityConfig, staticTown, cityVenueCount)
  // Hand-written guide hubs (Brighton, Worthing) name their whole area and replace the
  // template intro with the guide's own "what is here" section.
  const verifiedGuide = getHubGuide(city)
  const hubName = verifiedGuide?.areaName ?? displayName
  const h1 = verifiedGuide ? `Soft Play in ${hubName}` : locationContent.h1
  const { intro } = locationContent
  // Under-heading summary and FAQ are built from this hub's own venues
  // (lib/cityContent.ts). The unfiltered main list is what they describe, so use
  // the unfiltered city list, not whatever filter is currently applied.
  const contentVenues = splitByLocality(city, allCityVenues).core
  const nearbyTownNames = [...new Set(nearbyVenues.map((v) => getLocality(v)).filter((l): l is string => !!l))]
  const contentInput = { name: hubName, county, slug: city, venues: contentVenues.map(toStatsVenue), nearbyCount: nearbyVenues.length, nearbyTowns: nearbyTownNames }
  const heroIntro = buildCityIntro(contentInput)
  const cityStatsForSchema = computeCityStats(contentInput.venues)
  const cityMeta = buildOverrideMeta(city, displayName, cityStatsForSchema) ?? buildCityMeta(hubName, county, cityStatsForSchema)
  // Hand-verified guide (Worthing, Brighton) or, for large hubs, one built from the listings (lib/hubGuides.ts).
  const guide =
    getHubGuide(city) ??
    buildDataGuide(
      city,
      displayName,
      contentVenues.map((v) => ({ ...toStatsVenue(v), postcode: v.postcode, area: getLocality(v), baby_area: v.baby_area })),
      getPostForCity(displayName)
    )
  const genericFaqs = buildCityFaqs(contentInput)
  // A guide's own questions replace the generic ones it covers (lib/hubGuides.ts composeGuideFaqs).
  const faqs = guide ? composeGuideFaqs(guide, genericFaqs) : genericFaqs
  const answerFirst = guide || city === 'london' ? buildAnswerFirst({ name: hubName, venues: contentVenues.map((v) => ({ ...toStatsVenue(v), area: getLocality(v) })), nearbyCount: nearbyVenues.length, nearbyTowns: nearbyTownNames }) : null
  // Newest real change to any main-list venue (DB updated_at; static export: last verified).
  const lastUpdatedMs = contentVenues.reduce((max, v) => {
    const t = new Date((v.updated_at ?? v.last_verified_at ?? '') as string).getTime()
    return Number.isFinite(t) && t > max ? t : max
  }, 0)
  const lastUpdated = guide && lastUpdatedMs ? new Date(lastUpdatedMs).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/London' }) : null
  // The full comparison table is for the small hand-verified guide hubs; on a 60+ venue hub it would be a wall of rows.
  const comparisonVenues = guide && guide.kind !== 'listings'
    ? contentVenues.map((v) => ({ ...toStatsVenue(v), parties: v.parties, area: getLocality(v) }))
    : []

  const baseUrl = 'https://www.softplaynearme.co.uk'

  // Use reusable schema builders from lib/schema.ts
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', url: baseUrl },
    { name: 'Soft Play', url: `${baseUrl}/soft-play` },
    { name: `Soft Play in ${displayName}`, url: `${baseUrl}/soft-play/${city}` },
  ])

  const faqSchema = buildFAQSchema(faqs)

  // Reflects only the venues actually rendered on this page — an ItemList
  // claiming hundreds of items when the page shows 24 would be inaccurate
  // structured data, not just a bigger payload.
  const itemListSchema = buildItemListSchema(
    pagedVenues.map(v => ({
      name: v.name,
      slug: v.slug,
      citySlug: city,
      address: v.address,
      postcode: v.postcode,
      avgRating: v.avg_rating ? Number(v.avg_rating) : undefined,
      reviewCount: v.review_count ? Number(v.review_count) : undefined,
      venueType: v.venue_type,
    })),
    `Soft Play Centres in ${hubName}`,
    (pageNum - 1) * VENUES_PER_PAGE
  )

  const collectionPageSchema = buildCollectionPageSchema({
    name: h1,
    description: cityMeta.description,
    url: `${baseUrl}/soft-play/${city}`,
  })

  // Curated spotlight sections (only shown on fully unfiltered city pages).
  // Restricted to genuine soft play venues — trampoline parks, play farms,
  // and other family attractions shouldn't rank in soft-play-specific
  // modules even though they may still appear in the main listing.
  const hasActiveFilters = !!(filter || search || age.length || facilities.length || price || special.length || area)
  const showCurated = !hasActiveFilters && pageNum === 1 && venues.length >= 4
  const showNearby = !hasActiveFilters && !filter && pageNum === 1
  const nearbyGroups = showNearby ? groupNearbyByLocality(city, nearbyVenues) : []
  // Thin hubs redirected into this one (lib/indexing.ts): their venues are listed here,
  // grouped by town, keeping their own URLs.
  const mergedGroups = showNearby
    ? await Promise.all(
        (await getMergedInto(city)).map(async (slug) => {
          const name = getCityBySlug(slug)?.name || getStaticTownBySlug(slug)?.name || slug
          const venues = (await getVenues(slug, {})).filter((v) => isSoftPlayVenueType(v.venue_type)).map((v) => ({ ...v, city_slug: slug }))
          return { locality: name, anchor: `nearby-${slug}`, venues }
        }),
      ).then((gs) => gs.filter((g) => g.venues.length > 0))
    : []
  // Thin hub (1–2 soft play venues): list the closest venues filed under other hubs, so the
  // page answers "soft play near {town}" instead of repeating its one venue page.
  const ownSoftPlayCount = contentVenues.filter((v) => isSoftPlayVenueType(v.venue_type)).length
  const thinCentre = !hasActiveFilters && pageNum === 1 && ownSoftPlayCount <= THIN_HUB_MAX_VENUES ? hubCentre(city) : null
  const moreNear = thinCentre
    ? rankNearest(thinCentre, await getVenuesNearPoint(city, thinCentre), city).map(({ venue: v }) => ({
        slug: v.slug,
        name: v.name,
        lat: v.lat,
        lng: v.lng,
        citySlug: v.city_slug,
        // The venue's real town, or nothing: the hub it's filed under (Chester-le-Street under Newcastle) would mislead.
        area: getLocality({ id: v.id, postcode: v.postcode ?? null }),
      }))
    : []
  const ownCountWords = ['no soft play centres', 'one soft play centre', 'two soft play centres'][ownSoftPlayCount]
  // Every nearby area is a real link or isn't shown: a town with its own hub
  // links there; a town whose venues are in the Nearby section above links to
  // that block; anything else (no hub, no venues) is left out rather than
  // rendered as dead text.
  const nearbyAreaLinks = nearbyAreas.flatMap((area) => {
    const hub = nearbyCities.find((c) => c.name === area)
    if (hub) return [{ area, href: `/soft-play/${hub.slug}` }]
    const group = nearbyGroups.find((g) => g.locality.toLowerCase() === area.toLowerCase())
    return group ? [{ area, href: `#${group.anchor}` }] : []
  })
  // Headline count: the shared city total when nothing is filtered, otherwise
  // the size of the filtered result set. In the unfiltered case the list and
  // the shared total are the same query, so log loudly if they ever diverge.
  const headlineCount = hasActiveFilters || filter ? venues.length : cityVenueCount
  if (!hasActiveFilters && !filter && venues.length !== cityVenueCount) {
    console.warn(`[venue-count] ${city}: list has ${venues.length} venues but shared count is ${cityVenueCount}`)
  }
  const softPlayVenues = venues.filter(v => isSoftPlayVenueType(v.venue_type))
  // Featured (Premium/Bespoke) venues get their own spotlight, shown ahead of
  // the others — a single featured venue is still worth surfacing since it's
  // a paid placement, unlike the other categories which need a few to look
  // like a real "best of" grid.
  const featuredVenues = showCurated ? softPlayVenues.filter(v => v.featured).slice(0, 4) : []
  const sponsoredVenues = showCurated ? await getSponsoredCityVenues(city) : []
  const toddlerVenues = showCurated ? softPlayVenues.filter(v => v.toddler_area).slice(0, 4) : []
  // Top rated: only venues with enough reviews to mean something
  // (MIN_REVIEWS_FOR_TOP_RATED = 20). A 5.0 from 2 reviews is noise, not a ranking.
  // A maximum keeps a review-count outlier (mistagged big attraction, franchise HQ
  // listing, etc.) from dominating "most popular" regardless of whether
  // venue_type classification catches it.
  const MIN_REVIEWS_FOR_POPULAR = 5
  const MAX_REVIEWS_FOR_POPULAR = 5000
  const topRatedVenues = showCurated ? rankTopRated(softPlayVenues.map(toStatsVenue), 4) : []
  const cityBlogPost = getPostForCity(displayName)
  const moreCityPosts = guide ? getPostsForCity(displayName).filter((p) => p.slug !== cityBlogPost?.slug) : []

  const mostPopularVenues = showCurated
    ? [...softPlayVenues]
        .filter(v => v.review_count && Number(v.review_count) >= MIN_REVIEWS_FOR_POPULAR && Number(v.review_count) <= MAX_REVIEWS_FOR_POPULAR)
        .sort((a, b) => Number(b.review_count || 0) - Number(a.review_count || 0))
        .slice(0, 4)
    : []

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={faqSchema} />
      <JsonLd data={itemListSchema} />
      <JsonLd data={collectionPageSchema} />
      <TrackPageEvent name="city_view" params={{ city_slug: city, page: pageNum }} />

      <div className="min-h-screen bg-slate-50">
        <Header />

        <Breadcrumbs items={[{ label: 'Soft Play', href: '/soft-play' }, { label: `Soft Play in ${displayName}` }]} />

        {/* Hero */}
        <div className="bg-gradient-to-br from-purple-600 to-pink-500 text-white py-10 sm:py-12 px-4">
          <div className="max-w-7xl mx-auto">
            {/* Pages 2+ are indexable in their own right (self-canonical), so their
                H1 says which page it is, matching the title's "– Page N". */}
            <h1 className="text-3xl md:text-4xl font-bold mb-3">
              {h1}
              {pageNum > 1 && <span className="font-semibold"> – Page {pageNum}</span>}
            </h1>
            <p className="text-purple-100 text-lg max-w-3xl">{answerFirst ?? heroIntro}</p>
          </div>
        </div>

        {/* Quick facts strip */}
        <div className="bg-white border-b border-slate-200 py-3 px-4">
          <div className="max-w-7xl mx-auto flex flex-wrap gap-x-6 gap-y-1 text-sm">
            <span><strong className="text-slate-900">{headlineCount}</strong> <span className="text-slate-500">{headlineCount === 1 ? 'venue' : 'venues'} in {displayName}</span></span>
            {lastUpdated && (
              <span className="text-slate-500">Last updated <time dateTime={new Date(lastUpdatedMs).toISOString()}>{lastUpdated}</time></span>
            )}
          </div>
        </div>

        {city === 'london' && cityBlogPost && (
          <div className="bg-purple-50 border-b border-purple-100 py-3 px-4">
            <div className="max-w-7xl mx-auto text-sm text-purple-900">
              Not sure where to start?{' '}
              <Link href={`/blog/${cityBlogPost.slug}`} className="font-semibold underline hover:text-purple-700">
                Read our guide to the best soft play in London
              </Link>{' '}
              — venues compared by rating, toddler areas, parties and SEN sessions.
            </div>
          </div>
        )}


        {/* Sticky Filters */}
        {/* Sticky from tablet up only: on a phone a second sticky bar under the
            header would hold ~18% of the screen while scrolling the list. */}
        <div className="bg-white border-b border-slate-200 py-3 md:sticky md:top-16 z-40">
          <div className="max-w-7xl mx-auto px-4 overflow-x-auto">
            <div className="flex gap-2 min-w-max">
              <Button asChild variant={!filter ? 'default' : 'outline'} size="sm" className={!filter ? 'bg-purple-600' : ''}>
                <Link href={`/soft-play/${city}`}>
                  All Venues
                </Link>
              </Button>
              {visibleFilters.map((f) => (
                <Button key={f.slug} asChild variant="outline" size="sm">
                  <Link href={`/soft-play/${city}/${f.slug}`}>{f.name}</Link>
                </Button>
              ))}
              <Button asChild variant={filter === 'other' ? 'default' : 'outline'} size="sm" className={filter === 'other' ? 'bg-purple-600' : ''}>
                <Link href={`/soft-play/${city}?filter=other`}>
                  Other Family Activities
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <main id="main-content" className="max-w-7xl mx-auto px-4 py-8">
          <div className="lg:grid lg:grid-cols-4 lg:gap-8">

            {/* Filter sidebar: one instance, laid out responsively — a sticky
                collapsible bar on mobile, a sticky panel on desktop. (It used to
                be rendered twice, putting two full copies of the filters in the HTML.) */}
            <aside className="lg:col-span-1 mb-6 lg:mb-0">
              <FilterSidebar
                showSort
                openNowAvailable={openNowAvailable}
                mobileClassName="sticky top-[104px] z-30 bg-white border border-slate-200 rounded-xl px-4 py-3 mb-4 shadow-sm"
                desktopClassName="sticky top-24"
              />
            </aside>

            {/* Venue content */}
            <article className="lg:col-span-3">
              {/* Active filter chips */}
              <ActiveFilterBar className="mb-4" />

          {/* Curated Spotlight Sections */}
          {showCurated && (
            <div className="mb-10 space-y-8">
              {featuredVenues.length >= 1 && (
                <section>
                  <div className="flex items-center gap-2 mb-3">
                    <Sparkles className="w-5 h-5 text-purple-600" />
                    <h2 className="text-lg font-semibold text-slate-800">Featured in {displayName}</h2>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {featuredVenues.map((venue) => (
                      <Link
                        key={venue.slug}
                        href={`/soft-play/${city}/${venue.slug}`}
                        className="group block"
                        data-ga-featured={venue.id}
                      >
                        <div className="bg-white border-2 border-purple-200 rounded-lg p-4 hover:border-purple-400 hover:shadow-md transition-all h-full flex flex-col">
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-purple-700 bg-purple-50 border border-purple-200 rounded-full px-2 py-0.5 mb-2 w-fit">
                            <Sparkles className="w-3 h-3" /> Featured
                          </span>
                          <p className="font-semibold text-sm text-slate-800 group-hover:text-purple-600 line-clamp-2 flex-1">{venue.name}</p>
                          {venue.avg_rating && Number(venue.avg_rating) > 0 && (
                            <div className="flex items-center gap-1 mt-2 text-xs text-slate-500">
                              <Star className="w-3 h-3 text-yellow-400 fill-current" />
                              <span className="font-medium text-slate-700">{Number(venue.avg_rating).toFixed(1)}</span>
                            </div>
                          )}
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>
              )}

              {sponsoredVenues.length >= 1 && (
                <section>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wide text-amber-700 bg-amber-100 border border-amber-200 rounded-full px-2.5 py-1">
                      Sponsored
                    </span>
                    <span className="text-xs text-slate-500">Placed by our Bespoke partners</span>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {sponsoredVenues.map((venue) => (
                      <Link
                        key={venue.slug}
                        href={`/soft-play/${city}/${venue.slug}`}
                        className="group block"
                        data-ga-featured={venue.id}
                      >
                        <div className="bg-white border-2 border-amber-200 rounded-lg p-4 hover:border-amber-400 hover:shadow-md transition-all h-full flex flex-col">
                          <span className="text-[10px] font-bold uppercase tracking-wide text-amber-700 mb-2">Sponsored</span>
                          <p className="font-semibold text-sm text-slate-800 group-hover:text-amber-700 line-clamp-2">{venue.name}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>
              )}

              {toddlerVenues.length >= 2 && (
                <section>
                  <div className="flex items-center gap-2 mb-3">
                    <Baby className="w-5 h-5 text-blue-600" />
                    <h2 className="text-lg font-semibold text-slate-800">Best for Toddlers in {displayName}</h2>
                    <Link href="/blog/baby-and-toddler-soft-play-uk" className="ml-auto text-sm font-medium text-purple-700 hover:underline">UK baby &amp; toddler guide</Link>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {toddlerVenues.map((venue) => (
                      <Link key={venue.slug} href={`/soft-play/${city}/${venue.slug}`} className="group block">
                        <div className="bg-white border border-slate-200 rounded-lg p-4 hover:border-blue-300 hover:shadow-md transition-all h-full flex flex-col">
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200 rounded-full px-2 py-0.5 mb-2 w-fit">
                            <Baby className="w-3 h-3" /> Toddler Friendly
                          </span>
                          <p className="font-semibold text-sm text-slate-800 group-hover:text-blue-600 line-clamp-2 flex-1">{venue.name}</p>
                          {venue.avg_rating && Number(venue.avg_rating) > 0 && (
                            <div className="flex items-center gap-1 mt-2 text-xs text-slate-500">
                              <Star className="w-3 h-3 text-yellow-400 fill-current" />
                              <span className="font-medium text-slate-700">{Number(venue.avg_rating).toFixed(1)}</span>
                              {venue.review_count && Number(venue.review_count) > 0 && (
                                <span>({Number(venue.review_count).toLocaleString()})</span>
                              )}
                            </div>
                          )}
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>
              )}

              {topRatedVenues.length >= 2 && (
                <section>
                  <div className="flex items-center gap-2 mb-3">
                    <Star className="w-5 h-5 text-yellow-500 fill-current" />
                    <h2 className="text-lg font-semibold text-slate-800">Top Rated Soft Play in {displayName} <span className="text-sm font-normal text-slate-500">({MIN_REVIEWS_FOR_TOP_RATED}+ reviews)</span></h2>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {topRatedVenues.map((venue) => (
                      <Link key={venue.slug} href={`/soft-play/${city}/${venue.slug}`} className="group block">
                        <div className="bg-white border border-slate-200 rounded-lg p-4 hover:border-yellow-300 hover:shadow-md transition-all h-full flex flex-col">
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-yellow-700 bg-yellow-50 border border-yellow-200 rounded-full px-2 py-0.5 mb-2 w-fit">
                            <Star className="w-3 h-3 fill-current" /> {venue.rating.toFixed(1)} rated
                          </span>
                          <p className="font-semibold text-sm text-slate-800 group-hover:text-yellow-600 line-clamp-2 flex-1">{venue.name}</p>
                          <p className="mt-2 text-xs text-slate-500">{venue.reviews.toLocaleString()} reviews</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>
              )}

              {mostPopularVenues.length >= 2 && (
                <section>
                  <div className="flex items-center gap-2 mb-3">
                    <TrendingUp className="w-5 h-5 text-purple-600" />
                    <h2 className="text-lg font-semibold text-slate-800">Most Popular in {displayName}</h2>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {mostPopularVenues.map((venue) => (
                      <Link key={venue.slug} href={`/soft-play/${city}/${venue.slug}`} className="group block">
                        <div className="bg-white border border-slate-200 rounded-lg p-4 hover:border-purple-300 hover:shadow-md transition-all h-full flex flex-col">
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-purple-700 bg-purple-50 border border-purple-200 rounded-full px-2 py-0.5 mb-2 w-fit">
                            <TrendingUp className="w-3 h-3" /> {Number(venue.review_count).toLocaleString()} reviews
                          </span>
                          <p className="font-semibold text-sm text-slate-800 group-hover:text-purple-600 line-clamp-2 flex-1">{venue.name}</p>
                          {venue.avg_rating && Number(venue.avg_rating) > 0 && (
                            <div className="flex items-center gap-1 mt-2 text-xs text-slate-500">
                              <Star className="w-3 h-3 text-yellow-400 fill-current" />
                              <span className="font-medium text-slate-700">{Number(venue.avg_rating).toFixed(1)}</span>
                            </div>
                          )}
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>
              )}
            </div>
          )}

          {/* All Venues */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold text-slate-700">
              {showCurated ? `All Soft Play in ${displayName} ` : ''}{headlineCount} {headlineCount === 1 ? 'venue' : 'venues'}{!showCurated ? ' found' : ''}
              {totalPages > 1 && (
                <span className="text-slate-500 font-normal">
                  {' '}&mdash; showing {(pageNum - 1) * VENUES_PER_PAGE + 1}&ndash;{Math.min(pageNum * VENUES_PER_PAGE, venues.length)}
                </span>
              )}
            </h2>
          </div>

          {/* Venues Grid */}
          {venues.length === 0 ? (
            <div className="text-center py-16">
              <MapPin className="w-12 h-12 mx-auto text-slate-300 mb-4" />
              <h3 className="text-xl font-semibold text-slate-700 mb-2">No venues found yet</h3>
              <p className="text-slate-500 mb-6">We&apos;re still building our directory for {displayName}.</p>
              <Button asChild className="bg-purple-600 hover:bg-purple-700">
                <Link href="/add-venue">Add a Venue</Link>
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pagedVenues.map((venue, index) => {
                const hasFeatures = venue.toddler_area || venue.baby_area || venue.parties || venue.cafe || venue.parking || venue.sen_friendly
                const verifiedOn = formatLastVerified(venue.last_verified_at)
                const displayImage = isUsablePhotoUrl(venue.main_image_url) ? venue.main_image_url : null
                return (
                <Card key={venue.slug} className="group hover:shadow-lg transition-all duration-200 border-slate-200 overflow-hidden h-full flex flex-col">
                  {/* Venue thumbnail banner */}
                  <Link
                    href={`/soft-play/${city}/${venue.slug}`}
                    className="block"
                    tabIndex={-1}
                    aria-hidden="true"
                    data-ga-featured={venue.featured ? venue.id : undefined}
                  >
                    <div className="h-36 relative overflow-hidden bg-slate-100">
                      {displayImage ? (
                        <Image
                          src={displayImage}
                          alt={`${venue.name} soft play venue`}
                          fill
                          loading="lazy"
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                          sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw"
                        />
                      ) : (
                        <div
                          className="absolute inset-0"
                          style={{
                            background: `linear-gradient(135deg, hsl(${(index * 47 + 262) % 360}, 70%, 55%), hsl(${(index * 47 + 320) % 360}, 60%, 50%))`,
                          }}
                        >
                          <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-white/20 text-6xl font-bold select-none">
                              {venue.name.charAt(0)}
                            </span>
                          </div>
                        </div>
                      )}

                      <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/0 to-black/0" />
                      {/* Featured / Verified overlay */}
                      {(venue.featured || isVerified(venue)) && (
                        <div className="absolute top-2 left-2 flex gap-1">
                          {venue.featured && <FeaturedImpression venueId={venue.id} city={city} />}
                          {venue.featured && (
                            <Badge className="bg-yellow-400 text-yellow-900 text-xs">Featured</Badge>
                          )}
                          {isVerified(venue) && (
                            <Badge className="bg-blue-500 text-white text-xs inline-flex items-center gap-1">
                              <CheckCircle2 className="w-3 h-3" /> Verified
                            </Badge>
                          )}
                        </div>
                      )}
                      {/* Rating overlay */}
                      {venue.avg_rating && venue.avg_rating > 0 ? (
                        <div className="absolute top-2 right-2 flex items-center gap-1 bg-white/95 backdrop-blur-sm px-2 py-1 rounded-full shadow text-xs font-bold">
                          <Star className="w-3 h-3 text-yellow-400 fill-current" />
                          <span className="text-slate-800">{Number(venue.avg_rating).toFixed(1)}</span>
                          {venue.review_count && venue.review_count > 0 && (
                            <span className="text-slate-500 font-normal">({venue.review_count.toLocaleString()})</span>
                          )}
                        </div>
                      ) : null}
                    </div>
                  </Link>

                  <div className="p-5 flex-1 flex flex-col">
                    {/* Venue name */}
                    <Link
                      href={`/soft-play/${city}/${venue.slug}`}
                      className="hover:text-purple-600 transition-colors"
                      data-ga-featured={venue.featured ? venue.id : undefined}
                    >
                      <h3 className="text-lg font-bold leading-tight line-clamp-2 mb-2">
                        {venue.name}
                      </h3>
                    </Link>

                    {/* Location */}
                    <div className="flex items-center gap-2 text-sm text-slate-500 mb-3">
                      <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                      <span className="truncate">{venue.address || venue.postcode}</span>
                    </div>

                    {/* Practical facts — hours/price only when we hold them */}
                    <VenueCardFacts venue={venue} />

                    {/* Genuine review quote only — never the generic AI description */}
                    {getCardQuote(venue.review_snippet) && (
                      <p className="text-slate-600 text-sm mb-3 line-clamp-2 italic">
                        &ldquo;{getCardQuote(venue.review_snippet)}&rdquo;
                      </p>
                    )}

                    {/* Feature badges */}
                    {hasFeatures && (
                      <div className="flex flex-wrap gap-1.5 mt-auto pt-2">
                        {venue.toddler_area && (
                          <Badge variant="outline" className="text-xs gap-1 border-blue-200 text-blue-700 bg-blue-50">
                            <Baby className="w-3 h-3" /> Toddler
                          </Badge>
                        )}
                        {venue.baby_area && (
                          <Badge variant="outline" className="text-xs gap-1 border-blue-200 text-blue-700 bg-blue-50">
                            <Baby className="w-3 h-3" /> Baby area
                          </Badge>
                        )}
                        {venue.parties && (
                          <Badge variant="outline" className="text-xs gap-1 border-pink-200 text-pink-700 bg-pink-50">
                            <PartyPopper className="w-3 h-3" /> Parties
                          </Badge>
                        )}
                        {venue.sen_friendly && (
                          <Badge variant="outline" className="text-xs gap-1 border-green-200 text-green-700 bg-green-50">
                            <Heart className="w-3 h-3" /> SEN
                          </Badge>
                        )}
                        {venue.cafe && (
                          <Badge variant="outline" className="text-xs gap-1">
                            <Coffee className="w-3 h-3" /> Cafe
                          </Badge>
                        )}
                        {venue.parking && (
                          <Badge variant="outline" className="text-xs gap-1">
                            <Car className="w-3 h-3" /> Parking
                          </Badge>
                        )}
                      </div>
                    )}

                    {verifiedOn && (
                      <p className="text-xs text-slate-500 mt-2">
                        Verified {verifiedOn}
                      </p>
                    )}
                  </div>

                  {/* CTA footer */}
                  <div className="px-5 py-3 bg-slate-50 border-t border-slate-100 flex gap-2">
                    <Button asChild className="flex-1 bg-purple-600 hover:bg-purple-700" size="sm">
                      <Link href={`/soft-play/${city}/${venue.slug}`}>
                        View Details
                      </Link>
                    </Button>
                    {venue.website && (
                      <Button variant="outline" size="sm" asChild>
                        <a
                          href={venue.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Visit ${venue.name} website`}
                        >
                          <Globe className="w-4 h-4" />
                        </a>
                      </Button>
                    )}
                    {(venue.mapsUrl || formatAddressLine(venue.address, venue.postcode)) && (
                      <Button variant="outline" size="sm" asChild>
                        <a
                          href={venue.mapsUrl || `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(formatAddressLine(venue.address, venue.postcode)!)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Get directions to ${venue.name}`}
                        >
                          <Navigation className="w-4 h-4" />
                        </a>
                      </Button>
                    )}
                  </div>
                </Card>
              )})}
            </div>
          )}

          {/* Pagination — plain crawlable links, not a client-only "load
              more", so every page (and every venue on it) is reachable by a
              search engine. Pages are indexable and listed in the sitemap. */}
          {totalPages > 1 && (
            <nav aria-label="Venue list pages" className="flex flex-wrap items-center justify-center gap-2 mt-8">
              {pageNum > 1 && (
                <Button asChild variant="outline" size="sm">
                  <Link href={buildPageHref(pageNum - 1)} rel="prev">Previous</Link>
                </Button>
              )}
              {pageWindow(pageNum, totalPages).map((p, i) =>
                p === null ? (
                  <span key={`gap-${i}`} className="px-1 text-slate-500" aria-hidden="true">&hellip;</span>
                ) : p === pageNum ? (
                  <span key={p} aria-current="page" className="inline-flex h-8 min-w-8 items-center justify-center rounded-md bg-purple-600 px-2 text-sm font-medium text-white">
                    {p}
                  </span>
                ) : (
                  <Button key={p} asChild variant="outline" size="sm" className="min-w-8 px-2">
                    <Link href={buildPageHref(p)} aria-label={`Page ${p}`}>{p}</Link>
                  </Button>
                )
              )}
              {pageNum < totalPages && (
                <Button asChild variant="outline" size="sm">
                  <Link href={buildPageHref(pageNum + 1)} rel="next">Next</Link>
                </Button>
              )}
            </nav>
          )}

          {guide && !hasActiveFilters && pageNum === 1 && (
            <>
              <VenueComparisonTable citySlug={city} cityName={displayName} venues={comparisonVenues} />
              <HubGuide guide={guide} cityName={displayName} />
            </>
          )}

          {/* Blog post link — shown when a guide exists for this city */}
          {cityBlogPost && (
            <div className="mt-12">
              <Link
                href={`/blog/${cityBlogPost.slug}`}
                className="group flex items-start gap-4 rounded-xl border border-purple-200 bg-purple-50 p-5 hover:bg-purple-100 transition-colors"
              >
                <div className="flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wide text-purple-600 mb-1">Parent Guide</p>
                  {/* Not a heading: a link card repeating the post's title as an H2 competed with the post itself */}
                  <p className="text-base font-bold text-slate-900 group-hover:text-purple-700 leading-snug">{cityBlogPost.title}</p>
                  <p className="mt-1 text-sm text-slate-600 line-clamp-2">{cityBlogPost.excerpt}</p>
                </div>
                <span className="text-purple-500 mt-1 shrink-0">→</span>
              </Link>
              {moreCityPosts.length > 0 && (
                <ul className="mt-3 space-y-1 text-sm">
                  {moreCityPosts.map((p) => (
                    <li key={p.slug}>
                      <Link href={`/blog/${p.slug}`} className="text-purple-700 underline hover:text-purple-900">{p.title}</Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {/* Cross-promotion advert — after the listings, never inside them */}
          <AdSlot placement="city_page" city={city} className="mt-12" />

          {/* Category Links */}
          {visibleFilters.length > 0 && (
          <section aria-labelledby="category-heading" className="mt-12">
            <h2 id="category-heading" className="text-xl font-semibold mb-4">Browse by Category in {displayName}</h2>
            <div className="flex flex-wrap gap-2">
              {visibleFilters.map((f) => (
                <Link key={f.slug} href={`/soft-play/${city}/${f.slug}`}>
                  <Badge variant="outline" className="hover:bg-purple-50 hover:border-purple-300 cursor-pointer py-1.5 px-3">
                    {f.name} in {displayName}
                  </Badge>
                </Link>
              ))}
            </div>
          </section>
          )}

          {/* Popular Areas — London only, postcode-derived */}
          {city === 'london' && (
            <section aria-labelledby="london-areas-heading" className="mt-12">
              <div className="flex items-center gap-2 mb-4">
                <Compass className="w-5 h-5 text-purple-600" />
                <h2 id="london-areas-heading" className="text-xl font-semibold">Popular Areas in London</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {LONDON_AREAS.map((a) => {
                  const count = londonAreaCounts[a.slug] || 0
                  const isActive = area === a.slug
                  return (
                    <Link key={a.slug} href={londonAreaPages.has(a.slug) ? londonAreaPath(a.slug) : isActive ? `/soft-play/london` : `/soft-play/london?area=${a.slug}`}>
                      <Badge
                        variant="outline"
                        className={
                          isActive
                            ? 'bg-purple-600 text-white border-purple-600 cursor-pointer py-1.5 px-3'
                            : 'hover:bg-purple-50 hover:border-purple-300 cursor-pointer py-1.5 px-3'
                        }
                      >
                        {a.name}{count > 0 && <span className={isActive ? 'text-purple-100' : 'text-slate-500'}> ({count})</span>}
                      </Badge>
                    </Link>
                  )
                })}
              </div>
            </section>
          )}

          {/* Nearby towns: venues just outside the hub, listed once, here */}
          {showNearby && (
            <NearbyTowns
              cityName={displayName}
              citySlug={city}
              groups={[...nearbyGroups, ...mergedGroups]}
              hubSlugFor={(locality) => {
                const slug = cities.find((c) => c.name.toLowerCase() === locality.toLowerCase())?.slug ?? null
                // A merged hub redirects back here: no link.
                return slug && !mergedGroups.some((g) => g.anchor === `nearby-${slug}`) ? slug : null
              }}
            />
          )}

          {/* Nearby Areas */}
          {nearbyAreaLinks.length > 0 && (
            <section aria-labelledby="nearby-areas-heading" className="mt-12">
              <h2 id="nearby-areas-heading" className="text-xl font-semibold mb-4">Nearby Areas</h2>
              <div className="flex flex-wrap gap-2">
                {nearbyAreaLinks.map(({ area, href }) => (
                  <Link key={area} href={href}>
                    <Badge variant="outline" className="hover:bg-purple-50 hover:border-purple-300 cursor-pointer py-1.5 px-3">
                      {area}
                    </Badge>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {hubCounties.length > 0 && (
            <section aria-labelledby="county-pages-heading" className="mt-12">
              <h2 id="county-pages-heading" className="text-xl font-semibold mb-4">Soft play across the county</h2>
              <div className="flex flex-wrap gap-2">
                {hubCounties.map((c) => (
                  <Link key={c.slug} href={countyPath(c.slug)}>
                    <Badge variant="outline" className="hover:bg-purple-50 hover:border-purple-300 cursor-pointer py-1.5 px-3">
                      Soft play in {c.name}
                    </Badge>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {guide?.nearTowns && !hasActiveFilters && pageNum === 1 &&
            guide.nearTowns.map((t) => (
              <NearTown
                key={t.name}
                town={t.name}
                centre={t}
                hubSlug={city}
                venues={[...contentVenues, ...nearbyVenues].filter((v) => isSoftPlayVenueType(v.venue_type)).map((v) => ({ slug: v.slug, name: v.name, lat: v.lat, lng: v.lng, area: getLocality(v) }))}
              />
            ))}

          {thinCentre && moreNear.length > 0 && (
            <NearTown
              town={displayName}
              centre={thinCentre}
              hubSlug={city}
              venues={moreNear}
              show={NEAREST_SHOW}
              heading={`More soft play near ${displayName}`}
              lead={`We list ${ownCountWords} in ${displayName} itself. These are the closest others, listed under nearby towns, by straight-line distance from the centre of ${displayName}.`}
            />
          )}

          {guide && !hasActiveFilters && pageNum === 1 && <NearbyHubs hubs={guide.nearbyHubs} cityName={displayName} />}

          {/* Location Intro (template SEO copy) — not on hand-written guide hubs, whose guide covers it */}
          {!verifiedGuide && <LocationIntro content={dropUnsupportedClaims(intro, cityStatsForSchema)} locationName={displayName} />}

          {/* Hand-curated, fact-checked venue lists — Hull only, see data/hullCuratedVenues.ts */}
          {city === 'hull' && (
            <>
              <CuratedVenueSection group={HULL_CURATED_VENUES.citySection} />
              <CuratedVenueSection group={HULL_CURATED_VENUES.nearbySection} />
              <CuratedVenueSection group={HULL_CURATED_VENUES.notSoftPlaySection} />
            </>
          )}

          {/* FAQs */}
          {faqs.length > 0 && (
            <section aria-labelledby="city-faq-heading" className="mt-12">
              <h2 id="city-faq-heading" className="text-xl font-semibold mb-6">Frequently Asked Questions</h2>
              <dl className="space-y-4">
                {faqs.map((faq, index) => (
                  <div key={index} className="bg-white p-6 rounded-lg border border-slate-200">
                    <dt className="font-semibold text-lg mb-2">{faq.question}</dt>
                    <dd className="text-slate-600">{faq.answer}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

            </article> {/* end venue content col */}
          </div> {/* end lg:grid */}
        </main>

        <Footer />
      </div>
    </>
  )
}
