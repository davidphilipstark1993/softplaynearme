import type { CuratedVenueGroup } from '@/data/hullCuratedVenues'

/**
 * Renders one hand-curated, fact-checked venue list section (heading + intro
 * + venue cards linking to each venue's own official site). Server
 * component — no client-side JS. See data/hullCuratedVenues.ts for the
 * content contract and why this isn't a generic per-city mechanism.
 *
 * The venue name is plain text, not only the text of the external link: on the
 * live Hull page, items whose note was empty rendered as empty bullets in text
 * extraction (the name and category did not surface), so a venue with no note
 * looked like a blank list item. The official site is a separate link.
 */
export function CuratedVenueSection({ group }: { group: CuratedVenueGroup }) {
  if (group.venues.length === 0) return null

  return (
    <section className="mt-12">
      <h2 className="text-xl font-semibold text-slate-900 mb-2">{group.heading}</h2>
      {group.intro && <p className="text-slate-600 leading-relaxed mb-4">{group.intro}</p>}
      <ul className="space-y-3">
        {group.venues.map((v) => (
          <li key={v.name} className="border border-slate-200 rounded-lg p-4 bg-white">
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
              <strong className="font-semibold text-slate-900">{v.name}</strong>
              <span className="text-xs uppercase tracking-wide text-slate-500">{v.category}</span>
              <a
                href={v.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-purple-600 hover:text-purple-700 underline"
              >
                Official website
              </a>
            </div>
            {v.note && <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{v.note}</p>}
          </li>
        ))}
      </ul>
    </section>
  )
}
