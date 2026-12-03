/**
 * London-specific postcode-to-area mapping for the "Popular areas in London"
 * filter. Only London has enough postcode density and recognisable compass
 * geography (N/E/S/W plus well-known Greater London border codes) to make an
 * area breakdown meaningful — other cities aren't dense enough yet, so this
 * stays London-only rather than generalising to every city in
 * data/cities.json.
 *
 * Four areas, not seven: the old postcode areas (Central, North West, South
 * East, South West) are folded into their compass direction — NW/HA/WD join
 * North, SE/DA/BR/SW/CR/SM/KT join South, and EC/WC join East/West so a
 * future central venue lands somewhere instead of vanishing. Counts from the
 * main London list (58 venues): North 17, East 14, South 23, West 4.
 */

export interface LondonArea {
  slug: string
  name: string
}

export const LONDON_AREAS: LondonArea[] = [
  { slug: 'north-london', name: 'North London' },
  { slug: 'east-london', name: 'East London' },
  { slug: 'south-london', name: 'South London' },
  { slug: 'west-london', name: 'West London' },
]

// Outward-code prefix -> area slug. Inner London compass prefixes first,
// then Greater London border postcode areas mapped to their nearest
// compass direction (standard Royal Mail postcode-area geography).
const PREFIX_TO_AREA: Record<string, string> = {
  EC: 'east-london', // City of London — East, so a future central venue lands somewhere
  WC: 'west-london', // West End — West, for the same reason
  N: 'north-london',
  EN: 'north-london', // Enfield
  NW: 'north-london', // Camden / Brent / Barnet
  HA: 'north-london', // Harrow
  WD: 'north-london', // Watford border
  E: 'east-london',
  IG: 'east-london', // Ilford / Redbridge
  RM: 'east-london', // Romford
  SE: 'south-london',
  DA: 'south-london', // Dartford / Bexley
  BR: 'south-london', // Bromley
  SW: 'south-london',
  CR: 'south-london', // Croydon
  SM: 'south-london', // Sutton
  KT: 'south-london', // Kingston
  W: 'west-london',
  TW: 'west-london', // Twickenham / Hounslow
  UB: 'west-london', // Uxbridge / Hillingdon
}

/** Extracts the outward-code prefix (letters before the first digit) from a UK postcode. */
export function getLondonAreaSlug(postcode: string | null | undefined): string | null {
  if (!postcode) return null
  const match = postcode.trim().toUpperCase().match(/^([A-Z]{1,2})\d/)
  if (!match) return null
  return PREFIX_TO_AREA[match[1]] || null
}

export function getLondonAreaName(slug: string): string | undefined {
  return LONDON_AREAS.find((a) => a.slug === slug)?.name
}
