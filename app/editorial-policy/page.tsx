import type { Metadata } from 'next'
import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Breadcrumbs } from '@/components/layout/Breadcrumbs'
import { JsonLd } from '@/components/seo/JsonLd'
import { buildBreadcrumbSchema } from '@/lib/schema'

const SITE = 'https://www.softplaynearme.co.uk'
const URL = `${SITE}/editorial-policy`
const TITLE = 'Editorial Policy: How We Research Guides and Comparisons'
const DESCRIPTION =
  'How Soft Play Near Me researches its guides, chooses which venues appear on comparison pages, handles prices and dates, and corrects mistakes.'

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | Soft Play Near Me` },
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: 'website' },
}

export default function EditorialPolicyPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <Breadcrumbs items={[{ label: 'About', href: '/about' }, { label: 'Editorial policy' }]} />
      <JsonLd data={buildBreadcrumbSchema([{ name: 'Home', url: SITE }, { name: 'About', url: `${SITE}/about` }, { name: 'Editorial policy', url: URL }])} />
      <main id="main-content" className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="text-3xl font-bold text-slate-900 md:text-4xl">Editorial policy</h1>
        <p className="mt-4 text-lg text-slate-700">
          This page explains how our guides, comparison pages and tools are put together. For how individual venue
          listings are sourced, see <Link href="/about#how-listings-work" className="text-purple-700 hover:underline">how our listings work</Link>.
        </p>

        <div className="mt-8 space-y-8 leading-relaxed text-slate-700">
          <section>
            <h2 className="text-xl font-semibold text-slate-900">What we write about</h2>
            <p className="mt-2">
              Practical questions UK parents ask about indoor play: where to go, what it costs, what ages it suits, what
              to pack, and how to book parties. We write when we can answer from information we can check. If we can’t
              check something, we leave it out rather than guess.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900">How guides are researched</h2>
            <ul className="mt-2 list-disc space-y-2 pl-5">
              <li>Facts about a named venue (prices, rules, ages, sessions) come from that venue’s own website, and the guide links to the page we read.</li>
              <li>Each researched guide says when it was checked. Venues change prices and rules, so treat that date as the age of the information.</li>
              <li>Figures such as “12 of 12 centres” are counts of what we checked, not national statistics. We say how many venues a figure is based on.</li>
              <li>We do not write reviews, invent ratings, or say we have visited a venue unless a guide states that someone did. Star ratings shown on the site are Google ratings, with the number of reviews behind them.</li>
              <li>For health and safety questions we stick to what venues and official bodies publish, and we don’t give medical advice.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900">How comparison pages choose venues</h2>
            <p className="mt-2">
              Pages such as <Link href="/toddler-soft-play" className="text-purple-700 hover:underline">toddler soft play</Link>,{' '}
              <Link href="/sen-soft-play" className="text-purple-700 hover:underline">SEN soft play</Link> and{' '}
              <Link href="/role-play-centres" className="text-purple-700 hover:underline">role-play centres</Link> list a venue only when the
              venue’s website, its owner or our own checks confirm the facility, or when the venue’s own name says what it
              is (for example, “play café”). Each page states its rule under the introduction. A venue missing from a page
              may still have the facility: it means we haven’t confirmed it yet.
            </p>
            <p className="mt-2">
              Venues are grouped by place and ordered by Google rating and number of reviews. We don’t publish “best”
              rankings we can’t explain. Paid placement never changes what a page says about a venue, and featured
              venues are labelled.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900">Prices</h2>
            <p className="mt-2">
              Our <Link href="/soft-play-prices" className="text-purple-700 hover:underline">price comparison</Link> includes a price only when it was
              copied from the centre’s own prices page or confirmed in a dated check. Prices picked up automatically
              without a source are left out. We show the lowest and highest child prices a centre publishes, with its own
              price notes, because a single “price” would hide baby, peak and adult charges.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900">Calculators</h2>
            <p className="mt-2">
              Our <Link href="/tools" className="text-purple-700 hover:underline">tools</Link> work out estimates from the figures you enter.
              Any starting value is labelled with where it comes from (for example, the middle value across the centres
              whose prices we hold), and is never presented as a particular venue’s price.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900">Updates and corrections</h2>
            <p className="mt-2">
              When we correct a fact in a guide, we fix it and update the guide’s “last updated” date. To report a
              mistake, use “Report an issue” on a venue’s page, or email{' '}
              <a href="mailto:info@softplaynearme.co.uk?subject=Correction" className="text-purple-700 hover:underline">info@softplaynearme.co.uk</a>{' '}
              with the page and what has changed. A link to where the venue says so helps us fix it faster.
            </p>
            <p className="mt-2">
              Venue owners can <Link href="/add-venue" className="text-purple-700 hover:underline">claim their listing</Link> free and update it
              themselves.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900">Advertising</h2>
            <p className="mt-2">
              The site is funded by optional paid plans for venues and by advertising. Payment doesn’t buy a place on a
              comparison page or change what a guide says about a venue.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  )
}
