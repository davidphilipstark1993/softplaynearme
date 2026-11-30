/**
 * Venue and City configuration for Soft Play Near Me
 * Single source of truth for all soft play centre directory pages
 */

export interface CityConfig {
  slug: string
  name: string
  county: string
  region?: string
  metaTitle: string
  metaDescription: string
  h1: string
  intro: string
  nearbyAreas: string[]
  faqs: {
    question: string
    answer: string
  }[]
}

/**
 * Region lookup — maps counties to broader regions for content generation
 */
export const REGIONS: { region: string; counties: string[] }[] = [
  { region: 'Yorkshire', counties: ['East Yorkshire', 'North Yorkshire', 'West Yorkshire', 'South Yorkshire'] },
  { region: 'North East', counties: ['County Durham', 'Northumberland', 'Tyne and Wear'] },
  { region: 'North West', counties: ['Greater Manchester', 'Merseyside', 'Lancashire', 'Cheshire', 'Cumbria'] },
  { region: 'East Midlands', counties: ['Derbyshire', 'Nottinghamshire', 'Leicestershire', 'Lincolnshire', 'Northamptonshire'] },
  { region: 'West Midlands', counties: ['West Midlands', 'Staffordshire', 'Warwickshire', 'Worcestershire', 'Shropshire'] },
  { region: 'South East', counties: ['Kent', 'Surrey', 'Sussex', 'Hampshire', 'Berkshire', 'Oxfordshire', 'Buckinghamshire'] },
  { region: 'South West', counties: ['Devon', 'Cornwall', 'Somerset', 'Dorset', 'Gloucestershire', 'Wiltshire', 'Bristol'] },
  { region: 'East of England', counties: ['Norfolk', 'Suffolk', 'Essex', 'Cambridgeshire', 'Hertfordshire', 'Bedfordshire'] },
  { region: 'London', counties: ['Greater London'] },
]

export function getRegionForCounty(county: string): string | undefined {
  return REGIONS.find(r => r.counties.includes(county))?.region
}

export interface FilterConfig {
  slug: string
  name: string
  dbColumn: string
  metaTitleTemplate: string
  metaDescriptionTemplate: string
  h1Template: string
  introTemplate: string
}

// Available amenity filters
export const filters: FilterConfig[] = [
  {
    slug: 'toddler',
    name: 'Toddler Friendly',
    dbColumn: 'toddler_area',
    // No trailing "| ..." clause — the root layout's title template already
    // appends " | Soft Play Near Me", so a template-level suffix here doubled
    // up into an 90+ char final title (e.g. "...Southend-on-Sea | Under 3s &
    // Baby Friendly | Soft Play Near Me"). See app/soft-play/[city]/page.tsx's
    // metadataTitle() for the one case (Hull) that needs a literal full title.
    metaTitleTemplate: 'Toddler Soft Play in {city}',
    metaDescriptionTemplate: 'Find toddler-friendly soft play centres in {city} with dedicated baby and under 3s areas. Safe play spaces for your little ones.',
    h1Template: 'Toddler Soft Play in {city}',
    introTemplate: 'Looking for soft play suitable for babies and toddlers in {city}? These venues have dedicated areas for under 3s with age-appropriate equipment.',
  },
  {
    slug: 'birthday-parties',
    name: 'Birthday Parties',
    dbColumn: 'parties',
    metaTitleTemplate: 'Soft Play Birthday Parties in {city}',
    metaDescriptionTemplate: 'Book the perfect soft play birthday party in {city}. Compare venues with party packages, food options, and private hire.',
    h1Template: 'Soft Play Birthday Parties in {city}',
    introTemplate: 'Planning a birthday party in {city}? These soft play centres offer party packages, dedicated party rooms, and catering options.',
  },
  {
    slug: 'sen-friendly',
    name: 'SEN Friendly',
    dbColumn: 'sen_friendly',
    metaTitleTemplate: 'SEN-Friendly Soft Play in {city}',
    metaDescriptionTemplate: 'Find SEN-friendly soft play centres in {city} with quiet sessions, sensory rooms, and trained staff for children with additional needs.',
    h1Template: 'SEN Friendly Soft Play in {city}',
    introTemplate: 'These soft play centres in {city} cater to children with special educational needs and disabilities, offering quieter sessions and sensory-friendly facilities.',
  },
  {
    slug: 'with-cafe',
    name: 'With a Café',
    dbColumn: 'cafe',
    metaTitleTemplate: 'Soft Play with a Café in {city}',
    metaDescriptionTemplate: 'Soft play centres in {city} with an on-site café. See ratings, facilities and contact details.',
    h1Template: 'Soft Play with a Café in {city}',
    introTemplate: 'Soft play centres in {city} with an on-site café.',
  },
  {
    slug: 'open-now',
    name: 'Open Now',
    dbColumn: null, // Computed from opening_hours
    metaTitleTemplate: 'Soft Play Open Now in {city}',
    metaDescriptionTemplate: 'Find soft play centres open right now in {city}. Check opening times and visit today.',
    h1Template: 'Soft Play Open Now in {city}',
    introTemplate: 'Looking for somewhere to take the kids right now? Here are soft play centres currently open in {city}.',
  },
]

// City configurations — loaded from data/cities.json for easy bulk editing
import citiesData from '@/data/cities.json'
import hubCentres from '@/data/hub-centres.json'
export const cities: CityConfig[] = citiesData as CityConfig[]

/**
 * Get all city slugs for static generation
 */
export function getAllCitySlugs(): string[] {
  return cities.map((city) => city.slug)
}

/**
 * Get city config by slug
 */
export function getCityBySlug(slug: string): CityConfig | undefined {
  return cities.find((city) => city.slug === slug)
}

/**
 * Get filter config by slug
 */
export function getFilterBySlug(slug: string): FilterConfig | undefined {
  return filters.find((filter) => filter.slug === slug)
}

/**
 * Get nearby cities
 */
const NEARBY_MAX = 6
/** A configured neighbour further than this is dropped (e.g. Lancaster -> Carlisle, 94 km). */
const NEARBY_CONFIGURED_MAX_KM = 60
/** Hubs within this distance fill the list up to NEARBY_MAX, nearest first. */
const NEARBY_FILL_MAX_KM = 50

function hubKm(a: string, b: string): number | null {
  const A = (hubCentres as Record<string, { lat: number; lng: number }>)[a]
  const B = (hubCentres as Record<string, { lat: number; lng: number }>)[b]
  if (!A || !B) return null
  const r = (x: number) => (x * Math.PI) / 180
  const h = Math.sin(r(B.lat - A.lat) / 2) ** 2 + Math.cos(r(A.lat)) * Math.cos(r(B.lat)) * Math.sin(r(B.lng - A.lng) / 2) ** 2
  return 12742 * Math.asin(Math.sqrt(h))
}

/**
 * Hubs to link as "nearby": the hand-picked nearbyAreas first (when within 60 km of this
 * hub's centre, or when either centre is unknown), then the nearest other hubs within 50 km,
 * up to 6. Centres are data/hub-centres.json (OS Names), so links are geographically sensible
 * and no hub is left without any.
 */
export function getNearbyCities(citySlug: string): CityConfig[] {
  const city = getCityBySlug(citySlug)
  if (!city) return []

  const picked = city.nearbyAreas
    .map((area) => cities.find((c) => c.name.toLowerCase() === area.toLowerCase()))
    .filter((c): c is CityConfig => c !== undefined && c.slug !== citySlug)
    .filter((c) => (hubKm(citySlug, c.slug) ?? 0) <= NEARBY_CONFIGURED_MAX_KM)
  const seen = new Set(picked.map((c) => c.slug))
  const fill = cities
    .filter((c) => c.slug !== citySlug && !seen.has(c.slug))
    .map((c) => ({ c, d: hubKm(citySlug, c.slug) }))
    .filter((x): x is { c: CityConfig; d: number } => x.d !== null && x.d <= NEARBY_FILL_MAX_KM)
    .sort((a, b) => a.d - b.d)
    .map((x) => x.c)
  return [...new Map([...picked, ...fill].map((c) => [c.slug, c])).values()].slice(0, NEARBY_MAX)
}
