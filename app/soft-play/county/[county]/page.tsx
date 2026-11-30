import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Breadcrumbs } from '@/components/layout/Breadcrumbs'
import { JsonLd } from '@/components/seo/JsonLd'
import { TrackPageEvent } from '@/components/analytics/TrackPageEvent'
import { buildBreadcrumbSchema, buildFAQSchema } from '@/lib/schema'
import { getPool, STATIC_BUILD } from '@/lib/pool'
import { getCityBySlug } from '@/lib/venues'
import { getStaticTowns, getStaticVenuesByTown, getStaticTownBySlug } from '@/lib/staticVenues'
import { isVisibleVenueType, visibleVenueTypeSql } from '@/lib/venueTypes'
import { isVenueIndexable, VENUE_FACT_COLUMNS } from '@/lib/indexing'
import { getLocality } from '@/lib/localities'
import { trimMeta } from '@/lib/metaLength'
import { HUBS, hubPath } from '@/lib/categoryHubs'
import {
  COUNTIES, MIN_COUNTY_VENUES, countyFaqs, countyPath, getCounty, groupByDistrict, inCounty, needLists,
  type CountyConfig, type CountyVenue,
} from '@/lib/counties'

export const revalidate = 3600
export const dynamicParams = false

const SITE = 'https://www.softplaynearme.co.uk'

type Props = { params: Promise<{ county: string }> }

export function generateStaticParams() {
  return COUNTIES.map((c) => ({ county: c.slug }))
}

/** Indexable, visible venues in the county, from the DB or the static export. */
async function getCountyVenues(county: CountyConfig): Promise<CountyVenue[]> {
  if (!STATIC_BUILD) {
    try {
      const { rows } = await getPool().query(
        `SELECT id, name, slug, city_slug, city, town, postcode, rating, reviews_count, venue_type, completeness_score,
                toddler_area, baby_area, under_1s, has_under_1s, sen_friendly, has_sen_sessions, parties, cafe,
                age_range_min, age_range_max, price_from, prebooking_required, ons_district, ons_county,
                ${VENUE_FACT_COLUMNS}
           FROM venues v
          WHERE v.is_active = true AND ${visibleVenueTypeSql('v')}
            AND (v.ons_county = ANY($1) OR v.ons_district = ANY($2))`,
        [county.adminCounties, county.districts],
      )
      return rows.filter((v) => isVenueIndexable(v) && inCounty(county, v))
    } catch (error) {
      console.error(`[County] DB error for ${county.slug}:`, error)
    }
  }
  return getStaticTowns()
    .flatMap((t) => getStaticVenuesByTown(t.slug))
    .filter((v) => isVisibleVenueType(v.venueType))
    .map((v): CountyVenue => ({
      id: v.id, name: v.name, slug: v.slug, city_slug: v.townSlug, town: v.town, postcode: v.postcode,
      rating: v.rating ?? null, reviews_count: v.reviewCount ?? null, toddler_area: v.toddlerArea, baby_area: v.babyArea,
      sen_friendly: v.senFriendly, has_sen_sessions: v.hasSenSessions, parties: v.parties, cafe: v.cafe,
      price_from: v.priceFrom ?? null, ons_district: v.onsDistrict ?? null, ons_county: v.onsCounty ?? null,
    }))
    .filter((v) => inCounty(county, v))
}

const hubName = (slug: string) => getCityBySlug(slug)?.name ?? getStaticTownBySlug(slug)?.name

function title(county: CountyConfig, n: number) {
  return `Soft Play in ${county.name}: ${n} Centres Across the County`
}

function description(county: CountyConfig, venues: CountyVenue[]) {
  return trimMeta(
    `${venues.length} soft play centres across ${county.name}, grouped by area, with toddler areas, SEN sessions, party venues and Google ratings.`,
  )
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const county = getCounty((await params).county)
  if (!county) return {}
  const venues = await getCountyVenues(county)
  const url = `${SITE}${countyPath(county.slug)}`
  return {
    title: { absolute: title(county, venues.length) },
    description: description(county, venues),
    alternates: { canonical: url },
    robots: venues.length < MIN_COUNTY_VENUES ? { index: false, follow: true } : undefined,
    openGraph: { title: title(county, venues.length), description: description(county, venues), url, type: 'website' },
  }
}

export default async function CountyPage({ params }: Props) {
  const county = getCounty((await params).county)
  if (!county) notFound()
  const venues = await getCountyVenues(county)
  const groups = groupByDistrict([...venues])
  const needs = needLists(venues)
  const faqs = countyFaqs(county, venues)
  const others = COUNTIES.filter((c) => c.slug !== county.slug)

  // Town pages these venues are listed under, biggest first.
  const hubCounts = new Map<string, number>()
  for (const v of venues) hubCounts.set(v.city_slug, (hubCounts.get(v.city_slug) ?? 0) + 1)
  const hubs = [...hubCounts.entries()]
    .map(([slug, count]) => ({ slug, count, name: hubName(slug) }))
    .filter((h): h is { slug: string; count: number; name: string } => !!h.name)
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))

  const anchor = (s: string) => `area-${s.toLowerCase().replace(/\W+/g, '-')}`
  const FACT: Partial<Record<string, string>> = {
    'toddler-soft-play': 'have a toddler area or are aimed at under-6s',
    'baby-soft-play': 'have a baby area',
    'sen-soft-play': 'run SEN sessions or say they are SEN-friendly',
    'soft-play-parties': 'host birthday parties',
  }
  const facts = needs.filter((n) => FACT[n.hub]).map((n) => `${n.venues.length} ${FACT[n.hub]}`)

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Breadcrumbs items={[{ label: 'Soft Play', href: '/soft-play' }, { label: `Soft Play in ${county.name}` }]} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', url: SITE },
          { name: 'Soft Play', url: `${SITE}/soft-play` },
          { name: `Soft Play in ${county.name}` },
        ])}
      />
      {buildFAQSchema(faqs) && <JsonLd data={buildFAQSchema(faqs)!} />}
      <TrackPageEvent name="county_view" params={{ county: county.slug }} />

      <main id="main-content" className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">Soft Play in {county.name}</h1>
        <p className="mt-3 text-sm font-medium text-slate-600">
          {venues.length} venues in {groups.length} local council {groups.length === 1 ? 'area' : 'areas'}
        </p>
        <div className="mt-6 space-y-4 text-slate-700 leading-relaxed">
          <p>
            We list {venues.length} soft play centres across {county.name}.
            {facts.length > 0 && <> Of these, {facts.join(', ')}.</>}{' '}
            Below they are grouped by council area, with each area’s venues ordered by Google rating.
          </p>
          {county.coverage && <p className="text-sm text-slate-500">{county.coverage}</p>}
          <p className="text-sm text-slate-500">
            Facilities are listed only where the venue’s website, its owner or our own checks confirm them. A facility we don’t mention is unknown, not missing.
          </p>
        </div>

        {hubs.length > 0 && (
          <section className="mt-8">
            <h2 className="text-lg font-semibold text-slate-900">Town and city pages</h2>
            <p className="mt-2 flex flex-wrap gap-2">
              {hubs.map((h) => (
                <Link key={h.slug} href={`/soft-play/${h.slug}`} className="rounded-full border border-slate-200 px-3 py-1 text-sm text-slate-700 hover:bg-slate-50">
                  Soft play in {h.name}
                </Link>
              ))}
            </p>
          </section>
        )}

        <nav aria-label="Jump to area" className="mt-8">
          <h2 className="text-lg font-semibold text-slate-900">Areas</h2>
          <p className="mt-2 flex flex-wrap gap-2">
            {groups.map((g) => (
              <a key={g.district} href={`#${anchor(g.label)}`} className="rounded-full border border-slate-200 px-3 py-1 text-sm text-slate-700 hover:bg-slate-50">
                {g.label} ({g.venues.length})
              </a>
            ))}
          </p>
        </nav>

        <div className="mt-10 space-y-10">
          {groups.map((g) => (
            <section key={g.district} id={anchor(g.label)}>
              <h2 className="text-2xl font-semibold text-slate-900">
                Soft play in {g.label}
                <span className="ml-2 text-base font-normal text-slate-500">{g.venues.length} {g.venues.length === 1 ? 'venue' : 'venues'}</span>
              </h2>
              <ul className="mt-4 divide-y divide-slate-100 rounded-lg border border-slate-200">
                {g.venues.map((v) => {
                  const rating = Number(v.rating)
                  const place = getLocality(v)
                  return (
                    <li key={`${v.city_slug}/${v.slug}`} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-4 py-2">
                      <Link href={`/soft-play/${v.city_slug}/${v.slug}`} className="font-medium text-slate-900 hover:text-primary hover:underline">
                        {v.name}
                      </Link>
                      <span className="text-sm text-slate-500">
                        {[
                          place && place !== g.label ? place : '',
                          v.toddler_area ? 'toddler area' : '',
                          v.has_sen_sessions ? 'SEN sessions' : v.sen_friendly ? 'SEN-friendly' : '',
                          v.parties ? 'parties' : '',
                          v.price_from != null && Number(v.price_from) > 0 ? `from £${Number(v.price_from).toFixed(2)}` : '',
                          rating > 0 ? `${rating.toFixed(1)}★ on Google` : '',
                        ].filter(Boolean).join(' · ')}
                      </span>
                    </li>
                  )
                })}
              </ul>
            </section>
          ))}
        </div>

        {needs.length > 0 && (
          <section className="mt-12 rounded-lg border border-slate-200 bg-slate-50 p-6">
            <h2 className="text-xl font-semibold text-slate-900">By what you need in {county.name}</h2>
            <div className="mt-4 space-y-5">
              {needs.map((n) => (
                <div key={n.hub}>
                  <h3 className="font-semibold text-slate-800">
                    {n.heading} <span className="font-normal text-slate-500">({n.venues.length})</span>
                  </h3>
                  <p className="mt-1 text-sm text-slate-700">
                    {n.venues.map((v, i) => (
                      <span key={`${v.city_slug}/${v.slug}`}>
                        {i > 0 && ' · '}
                        <Link href={`/soft-play/${v.city_slug}/${v.slug}`} className="text-primary hover:underline">{v.name}</Link>
                      </span>
                    ))}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {HUBS[n.hub].basis} <Link href={hubPath(n.hub)} className="text-primary hover:underline">See {HUBS[n.hub].label} across the UK</Link>
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="mt-12">
          <h2 className="text-2xl font-semibold text-slate-900">Questions parents ask</h2>
          <dl className="mt-4 space-y-5">
            {faqs.map((f) => (
              <div key={f.question}>
                <dt className="font-semibold text-slate-800">{f.question}</dt>
                <dd className="mt-1 text-slate-700 leading-relaxed">{f.answer}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-12 rounded-lg border border-slate-200 p-6">
          <h2 className="text-xl font-semibold text-slate-900">Other counties</h2>
          <p className="mt-3 text-sm text-slate-700">
            {others.map((c, i) => (
              <span key={c.slug}>
                {i > 0 && ' · '}
                <Link href={countyPath(c.slug)} className="text-primary hover:underline">Soft play in {c.name}</Link>
              </span>
            ))}
          </p>
          <p className="mt-3 text-sm text-slate-600">
            Or browse <Link href="/soft-play" className="text-primary hover:underline">every town and city</Link>.
          </p>
        </section>
      </main>
      <Footer />
    </div>
  )
}
