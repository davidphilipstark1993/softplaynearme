import type { Metadata } from 'next'
import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Breadcrumbs } from '@/components/layout/Breadcrumbs'
import { JsonLd } from '@/components/seo/JsonLd'
import { buildBreadcrumbSchema } from '@/lib/schema'
import { TYPICAL, RESEARCHED } from '@/lib/typicalCosts'
import { PartyCostCalculator } from '@/components/tools/PartyCostCalculator'

const SITE = 'https://www.softplaynearme.co.uk'
const URL = `${SITE}/tools/party-cost-calculator`
const TITLE = 'Soft Play Party Cost Calculator: Package vs Exclusive Hire'
const DESCRIPTION =
  'Estimate the cost of a soft play birthday party: price per child, minimum numbers, exclusive hire, adult food, cake and party bags. Compare both options.'

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | Soft Play Near Me` },
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: 'website' },
}

export default function PartyCostCalculatorPage() {
  const perChild = (TYPICAL.partyLow + TYPICAL.partyHigh) / 2
  const app = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Soft play party cost calculator',
    url: URL,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'GBP' },
  }
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <Breadcrumbs items={[{ label: 'Tools', href: '/tools' }, { label: 'Party cost calculator' }]} />
      <JsonLd data={buildBreadcrumbSchema([{ name: 'Home', url: SITE }, { name: 'Tools', url: `${SITE}/tools` }, { name: 'Party cost calculator', url: URL }])} />
      <JsonLd data={app} />
      <main id="main-content" className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">Soft Play Party Cost Calculator</h1>
        <p className="mt-4 leading-relaxed text-slate-700">
          Soft play venues sell parties two ways: a package priced per child (usually with a minimum number), or
          exclusive hire of the play area for a flat fee. Enter your guest list and the venue’s prices to see the total
          and the cost per child for each, with adult food, cake and party bags added.
        </p>
        <div className="mt-8">
          <PartyCostCalculator
            typicalPerChild={perChild}
            typicalHireLow={TYPICAL.exclusiveHireLow}
            typicalHireHigh={TYPICAL.exclusiveHireHigh}
            researched={RESEARCHED}
          />
        </div>
        <section className="mt-10 space-y-3 leading-relaxed text-slate-700">
          <h2 className="text-2xl font-semibold text-slate-900">Where the starting figures come from</h2>
          <p>
            The starting values are a UK-wide guide from prices published by UK venues, researched in {RESEARCHED}:
            parties at about £{TYPICAL.partyLow}–£{TYPICAL.partyHigh} per child, and exclusive hire at about
            £{TYPICAL.exclusiveHireLow}–£{TYPICAL.exclusiveHireHigh}. They are not any one venue’s price.
          </p>
          <p>
            When you compare venues, ask what the price includes (food, a host, the party room, invitations), how long
            you get on the play frame and in the room, whether adults are charged, and the deposit and cancellation
            terms.
          </p>
        </section>
        <section className="mt-10 rounded-lg border border-slate-200 bg-white p-6">
          <h2 className="text-xl font-semibold text-slate-900">Related</h2>
          <ul className="mt-3 space-y-2">
            <li><Link href="/blog/soft-play-party-cost-uk" className="text-purple-700 hover:underline">How much does a soft play party cost in the UK?</Link></li>
            <li><Link href="/blog/soft-play-closed-party-booking" className="text-purple-700 hover:underline">Booking an exclusive (closed) soft play party</Link></li>
            <li><Link href="/soft-play-parties" className="text-purple-700 hover:underline">Soft play party venues near you</Link></li>
            <li><Link href="/tools/soft-play-cost-calculator" className="text-purple-700 hover:underline">Family visit cost calculator</Link></li>
          </ul>
        </section>
      </main>
      <Footer />
    </div>
  )
}
