/** Where a venue-page visitor came from, from document.referrer (see components/venue/VisitBeacon.tsx). */
export function classifyReferrer(referrer: string, ownHost: string): string {
  if (!referrer) return 'direct'
  let host = ''
  try {
    host = new URL(referrer).hostname.replace(/^www\./, '')
  } catch {
    return 'other'
  }
  if (host === ownHost.replace(/^www\./, '')) return 'site'
  if (/(^|\.)google\.|(^|\.)bing\.com$|duckduckgo\.com$|(^|\.)yahoo\.|ecosia\.org$/.test(host)) return 'search'
  if (/facebook\.com$|instagram\.com$|t\.co$|twitter\.com$|x\.com$|tiktok\.com$|pinterest\.|linkedin\.com$|whatsapp/.test(host)) return 'social'
  return 'other'
}
