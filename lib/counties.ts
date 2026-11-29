/**
 * County pages (/soft-play/county/{slug}), 29 Nov 2026.
 *
 * Search Console (3 months to 24 Nov 2026) shows "soft play {county}" queries with no
 * page targeting them, ranking at positions 24–57: Lincolnshire 319 impressions,
 * Norfolk 228, Leicestershire 126, West Yorkshire 96, East Yorkshire 95, Dorset 66,
 * Merseyside 51, Nottinghamshire 48. Town hubs don't answer these, because a county
 * spans several hubs and a hub can straddle a county line (the Lincoln hub includes
 * Newark, which is in Nottinghamshire).
 *
 * Membership comes only from ONS geography stored per venue (ons_district /
 * ons_county, scripts/migrations/phase19-01-ons-geography.mjs), never from the hub a
 * venue is filed under or the older `county` column. Each county is the ceremonial
 * county people mean when they search: the two-tier county plus its unitary
 * authorities (Lincolnshire includes North and North East Lincolnshire).
 *
 * Cambridgeshire also has impressions but only 4 listed venues, so it has no page
 * yet. Add a county here once it has MIN_COUNTY_VENUES indexable venues across at
 * least two local authority areas.
 */
import { HUBS, type HubSlug, type HubVenue } from '@/lib/categoryHubs'

export interface CountyConfig {
  slug: string
  name: string
  /** ONS admin_county values (two-tier areas). */
  adminCounties: string[]
  /** ONS admin_district values for unitary or metropolitan districts in the county. */
  districts: string[]
  /** What the county covers, when that isn't obvious from the name. */
  coverage?: string
}

export const COUNTIES: CountyConfig[] = [
  {
    slug: 'lincolnshire',
    name: 'Lincolnshire',
    adminCounties: ['Lincolnshire'],
    districts: ['North Lincolnshire', 'North East Lincolnshire'],
    coverage: 'This page covers the whole county, including North Lincolnshire and North East Lincolnshire (Scunthorpe, Grimsby and Cleethorpes).',
  },
  { slug: 'norfolk', name: 'Norfolk', adminCounties: ['Norfolk'], districts: [] },
  {
    slug: 'east-yorkshire',
    name: 'East Yorkshire',
    adminCounties: [],
    districts: ['East Riding of Yorkshire', 'Kingston upon Hull, City of'],
    coverage: 'This page covers the East Riding of Yorkshire and the city of Hull.',
  },
  {
    slug: 'west-yorkshire',
    name: 'West Yorkshire',
    adminCounties: [],
    districts: ['Leeds', 'Bradford', 'Calderdale', 'Kirklees', 'Wakefield'],
    coverage: 'This page covers Leeds, Bradford, Calderdale (Halifax), Kirklees (Huddersfield, Dewsbury) and Wakefield.',
  },
  {
    slug: 'leicestershire',
    name: 'Leicestershire',
    adminCounties: ['Leicestershire'],
    districts: ['Leicester'],
    coverage: 'This page covers the county and the city of Leicester. Rutland is a separate county and isn’t included.',
  },
  {
    slug: 'nottinghamshire',
    name: 'Nottinghamshire',
    adminCounties: ['Nottinghamshire'],
    districts: ['Nottingham'],
    coverage: 'This page covers the county and the city of Nottingham.',
  },
  {
    slug: 'dorset',
    name: 'Dorset',
    adminCounties: [],
    districts: ['Dorset', 'Bournemouth, Christchurch and Poole'],
    coverage: 'This page covers Dorset and Bournemouth, Christchurch and Poole.',
  },
  {
    slug: 'merseyside',
    name: 'Merseyside',
    adminCounties: [],
    districts: ['Liverpool', 'Sefton', 'Knowsley', 'St. Helens', 'Wirral'],
    coverage: 'This page covers Liverpool, Sefton, Knowsley, St Helens and the Wirral.',
  },
]

/** Below this many indexable venues a county page is noindex and left out of the sitemap. */
export const MIN_COUNTY_VENUES = 8

export const countyPath = (slug: string) => `/soft-play/county/${slug}`

export const getCounty = (slug: string) => COUNTIES.find((c) => c.slug === slug)

export interface CountyVenue extends HubVenue {
  id?: number
  postcode?: string | null
  ons_district?: string | null
  ons_county?: string | null
}

export function inCounty(county: CountyConfig, v: { ons_district?: string | null; ons_county?: string | null }): boolean {
  if (!v.ons_district) return false
  return (!!v.ons_county && county.adminCounties.includes(v.ons_county)) || county.districts.includes(v.ons_district)
}

/** The county page a venue belongs on, if any. */
export function countyFor(v: { ons_district?: string | null; ons_county?: string | null }): CountyConfig | undefined {
  return COUNTIES.find((c) => inCounty(c, v))
}

/** "Kingston upon Hull, City of" → "Hull"; "St. Helens" → "St Helens". */
export function districtLabel(district: string): string {
  if (district === 'Kingston upon Hull, City of') return 'Hull'
  return district.replace(/^(.*), (City|County) of$/, '$1').replace(/\bSt\. /g, 'St ')
}

const ratingOf = (v: HubVenue) => Number(v.rating) || 0
const byRating = (a: HubVenue, b: HubVenue) =>
  ratingOf(b) - ratingOf(a) || (b.reviews_count ?? 0) - (a.reviews_count ?? 0) || a.name.localeCompare(b.name)

export interface DistrictGroup<T extends CountyVenue> {
  district: string
  label: string
  venues: T[]
}

/** Venues grouped by local authority area, biggest area first; venues by Google rating. */
export function groupByDistrict<T extends CountyVenue>(venues: T[]): DistrictGroup<T>[] {
  const map = new Map<string, T[]>()
  for (const v of venues) {
    const d = v.ons_district!
    map.set(d, [...(map.get(d) ?? []), v])
  }
  return [...map.entries()]
    .map(([district, list]) => ({ district, label: districtLabel(district), venues: list.sort(byRating) }))
    .sort((a, b) => b.venues.length - a.venues.length || a.label.localeCompare(b.label))
}

/** The needs a county page breaks out, using the national hubs' own rules. */
export const COUNTY_NEEDS: { hub: HubSlug; heading: string }[] = [
  { hub: 'toddler-soft-play', heading: 'Toddler soft play' },
  { hub: 'baby-soft-play', heading: 'Baby-friendly soft play' },
  { hub: 'sen-soft-play', heading: 'SEN and sensory-friendly soft play' },
  { hub: 'soft-play-parties', heading: 'Soft play party venues' },
  { hub: 'play-cafes', heading: 'Play cafés' },
]

export function needLists<T extends CountyVenue>(venues: T[]) {
  return COUNTY_NEEDS.map((n) => ({ ...n, venues: venues.filter(HUBS[n.hub].matches).sort(byRating) })).filter((n) => n.venues.length > 0)
}

const listNames = (vs: HubVenue[], max = 5) => {
  const names = vs.slice(0, max).map((v) => v.name)
  const rest = vs.length - names.length
  if (rest > 0) return `${names.join(', ')} and ${rest} more`
  return names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names.at(-1)}` : names[0] ?? ''
}

/** FAQ answers computed from the listed venues, so they are always true of the page. */
export function countyFaqs(county: CountyConfig, venues: CountyVenue[]): { question: string; answer: string }[] {
  const n = venues.length
  const groups = groupByDistrict([...venues])
  const name = county.name
  const faqs: { question: string; answer: string }[] = []
  const top = groups.slice(0, 3).map((g) => `${g.label} (${g.venues.length})`)
  faqs.push({
    question: `How many soft play centres are there in ${name}?`,
    answer: `We list ${n} soft play centres in ${name}, across ${groups.length} local council ${groups.length === 1 ? 'area' : 'areas'}. The most are in ${top.length > 1 ? `${top.slice(0, -1).join(', ')} and ${top.at(-1)}` : top[0]}.`,
  })
  for (const need of needLists(venues)) {
    if (need.hub === 'play-cafes' || need.hub === 'baby-soft-play') continue
    const label = HUBS[need.hub].label
    faqs.push({
      question: need.hub === 'soft-play-parties'
        ? `Which soft play centres in ${name} do birthday parties?`
        : `Where can I find ${label} in ${name}?`,
      answer: `${need.venues.length} of the ${n} venues listed here ${need.venues.length === 1 ? 'qualifies' : 'qualify'}: ${listNames(need.venues)}. ${HUBS[need.hub].basis}`,
    })
  }
  const rated = venues.filter((v) => ratingOf(v) > 0 && (v.reviews_count ?? 0) >= 50).sort(byRating).slice(0, 3)
  if (rated.length === 3) {
    faqs.push({
      question: `Which soft play centres in ${name} have the highest Google ratings?`,
      answer: `Among venues with at least 50 Google reviews: ${rated.map((v) => `${v.name} (${ratingOf(v).toFixed(1)} from ${v.reviews_count} reviews)`).join(', ')}. Ratings change, so check recent reviews before you go.`,
    })
  }
  const prices = venues.map((v) => Number(v.price_from)).filter((p) => p > 0).sort((a, b) => a - b)
  if (prices.length >= 5) {
    faqs.push({
      question: `How much does soft play cost in ${name}?`,
      answer: `${prices.length} of the listed venues publish a child entry price. Their lowest child prices run from £${prices[0].toFixed(2)} to £${prices.at(-1)!.toFixed(2)}. Each venue page shows the prices we hold and when they were checked.`,
    })
  }
  const booking = venues.filter((v) => v.prebooking_required === true).length
  faqs.push({
    question: 'Do I need to book?',
    answer: booking > 0
      ? `${booking} of the ${n} venues listed here ${booking === 1 ? 'says' : 'say'} you need to book in advance. For the others we don’t hold a booking rule, so check the venue page or call ahead, especially at weekends and in school holidays.`
      : 'We don’t hold a booking rule for most of these venues, so check the venue page or call ahead, especially at weekends and in school holidays.',
  })
  return faqs
}
