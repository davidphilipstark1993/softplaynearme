/**
 * Recurring seasonal content opportunities, for the admin SEO dashboard (/admin/seo).
 *
 * Fixed-date moments (Christmas, Halloween) use their real dates. School holidays differ by
 * council and nation, so their windows here are planning windows only ("start research"), never
 * dates to publish. A guide that names holiday dates must take them from each council's or
 * nation's own published term dates.
 */

export interface SeasonalMoment {
  key: string
  label: string
  /** Month (1–12) and day the moment starts; the dashboard counts down to the next occurrence. */
  month: number
  day: number
  /** Days before the start that content should be live (search demand rises before the event). */
  leadDays: number
  /** Dates vary by council or nation: verify before naming any date in a guide. */
  datesVary?: boolean
  /** Existing evergreen guides that cover this moment. */
  guides: string[]
  /** What a new or refreshed guide would need, in a line. */
  needs: string
}

export const SEASONAL_MOMENTS: SeasonalMoment[] = [
  { key: 'january', label: 'January indoor activities', month: 1, day: 2, leadDays: 21, guides: [], needs: 'Indoor ideas for the post-Christmas lull; January price changes at centres we hold prices for.' },
  { key: 'feb-half-term', label: 'February half-term', month: 2, day: 9, leadDays: 28, datesVary: true, guides: [], needs: 'Per-council dates (England), nation dates (Scotland, Wales, NI); holiday opening at listed centres.' },
  { key: 'easter', label: 'Easter holidays', month: 3, day: 28, leadDays: 28, datesVary: true, guides: [], needs: 'Bank holiday opening; Easter events only where a venue publishes them.' },
  { key: 'may-bank-holidays', label: 'May bank holidays', month: 5, day: 1, leadDays: 14, guides: [], needs: 'Bank holiday opening and peak pricing at listed centres.' },
  { key: 'may-half-term', label: 'May half-term', month: 5, day: 23, leadDays: 21, datesVary: true, guides: [], needs: 'Per-council dates; rainy-day alternatives.' },
  { key: 'summer', label: 'Summer holidays', month: 7, day: 1, leadDays: 30, datesVary: true, guides: [], needs: 'Scotland breaks up late June, England and Wales late July. Holiday sessions, peak prices.' },
  { key: 'september', label: 'September toddler term-time', month: 9, day: 1, leadDays: 14, guides: ['baby-and-toddler-soft-play-uk'], needs: 'Term-time toddler sessions and off-peak prices.' },
  { key: 'oct-half-term', label: 'October half-term', month: 10, day: 17, leadDays: 28, datesVary: true, guides: [], needs: 'Per-council dates; Halloween sessions where venues publish them.' },
  { key: 'halloween', label: 'Halloween', month: 10, day: 31, leadDays: 28, guides: [], needs: 'Only events venues publish, with links; no assumed events.' },
  { key: 'santa', label: 'Santa grottos and Christmas events', month: 11, day: 20, leadDays: 42, guides: ['santa-at-soft-play-uk'], needs: 'Refresh each venue’s Santa dates and prices from its site each year.' },
  { key: 'christmas-hours', label: 'Christmas and New Year opening', month: 12, day: 24, leadDays: 28, guides: ['soft-play-christmas-opening-times-uk'], needs: 'Re-check published festive hours each year; Boxing Day and New Year’s Day are the most searched.' },
]

export interface UpcomingMoment extends SeasonalMoment {
  start: Date
  /** When content should be live (start minus leadDays). */
  publishBy: Date
  daysToStart: number
}

/** Moments whose next start falls within `withinDays` of `now`, soonest first. */
export function upcomingMoments(now: Date, withinDays = 120): UpcomingMoment[] {
  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate())
  return SEASONAL_MOMENTS.map((m) => {
    let start = Date.UTC(now.getUTCFullYear(), m.month - 1, m.day)
    if (start < today) start = Date.UTC(now.getUTCFullYear() + 1, m.month - 1, m.day)
    return {
      ...m,
      start: new Date(start),
      publishBy: new Date(start - m.leadDays * 86_400_000),
      daysToStart: Math.round((start - today) / 86_400_000),
    }
  })
    .filter((m) => m.daysToStart <= withinDays)
    .sort((a, b) => a.daysToStart - b.daysToStart)
}
