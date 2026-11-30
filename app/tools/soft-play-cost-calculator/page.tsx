import type { Metadata } from 'next'
import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Breadcrumbs } from '@/components/layout/Breadcrumbs'
import { JsonLd } from '@/components/seo/JsonLd'
import { buildBreadcrumbSchema } from '@/lib/schema'
import { getPricedVenues, priceStats } from '@/lib/priceData'
import { FamilyCostCalculator, type CalculatorVenue } from '@/components/tools/FamilyCostCalculator'

export const revalidate = 3600

const SITE = 'https://www.softplaynearme.co.uk'
const URL = `${SITE}/tools/soft-play-cost-calculator`
const TITLE = 'Soft Play Cost Calculator: What a Family Visit Costs'
const DESCRIPTION =
  'Work out what soft play costs your family per visit, per month and per year, and whether a play pass is worth it. Uses checked prices from UK centres.'

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | Soft Play Near Me` },
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: 'website' },
}

export default async function SoftPlayCostCalculatorPage() {
  const priced = await getPricedVenues()
  const s = priceStats(priced)
  const venues: CalculatorVenue[] = [...priced]
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((v) => ({
      key: `${v.citySlug}/${v.slug}`,
      name: v.name,
      href: `/soft-play/${v.citySlug}/${v.slug}`,
      cityName: v.cityName,
      note: v.note,
      priceFrom: v.priceFrom,
      priceTo: v.priceTo,
    }))
  const defaultChildPrice = Math.round((s.medianTop ?? 8) * 4) / 4

  const app = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Soft play family cost calculator',
    url: URL,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'GBP' },
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <Breadcrumbs items={[{ label: 'Tools', href: '/tools' }, { label: 'Soft play cost calculator' }]} />
      <JsonLd data={buildBreadcrumbSchema([{ name: 'Home', url: SITE }, { name: 'Tools', url: `${SITE}/tools` }, { name: 'Soft play cost calculator', url: URL }])} />
      <JsonLd data={app} />
      <main id="main-content" className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">Soft Play Cost Calculator</h1>
        <p className="mt-4 leading-relaxed text-slate-700">
          Add up what a soft play trip costs your family: tickets for each child, babies and adults, plus food and
          parking. Then see the monthly and yearly cost, and how many visits a play pass needs to pay for itself.
          Pick a centre to see the prices it publishes, checked on its own website.
        </p>
        <div className="mt-8">
          <FamilyCostCalculator venues={venues} defaultChildPrice={defaultChildPrice} sampleSize={s.count} />
        </div>
        <section className="mt-10 space-y-3 leading-relaxed text-slate-700">
          <h2 className="text-2xl font-semibold text-slate-900">How the numbers work</h2>
          <p>
            Per visit is every ticket plus food and parking. Per month multiplies that by your visits, and per year by
            twelve. The pass check divides the pass price by your entry cost per visit (food and parking left out,
            because a pass rarely covers them).
          </p>
          <p>
            The starting child price, £{defaultChildPrice.toFixed(2)}, is the middle value of the highest child price
            published by the {s.count} UK centres on our <Link href="/soft-play-prices" className="text-purple-700 underline">soft play prices</Link> page.
            It is a rough guide only: replace it with your centre’s price.
          </p>
        </section>
        <section className="mt-10 rounded-lg border border-slate-200 bg-white p-6">
          <h2 className="text-xl font-semibold text-slate-900">Related</h2>
          <ul className="mt-3 space-y-2">
            <li><Link href="/soft-play-prices" className="text-purple-700 hover:underline">Soft play prices at {s.count} UK centres</Link></li>
            <li><Link href="/tools/party-cost-calculator" className="text-purple-700 hover:underline">Soft play party cost calculator</Link></li>
            <li><Link href="/search" className="text-purple-700 hover:underline">Find soft play near you</Link></li>
          </ul>
        </section>
      </main>
      <Footer />
    </div>
  )
}
