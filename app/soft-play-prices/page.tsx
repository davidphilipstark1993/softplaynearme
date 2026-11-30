import type { Metadata } from 'next'
import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Breadcrumbs } from '@/components/layout/Breadcrumbs'
import { JsonLd } from '@/components/seo/JsonLd'
import { buildBreadcrumbSchema, buildFAQSchema } from '@/lib/schema'
import { trimMeta } from '@/lib/metaLength'
import { getPricedVenues, priceStats, gbp, type PricedVenue, type PriceStats } from '@/lib/priceData'

export const revalidate = 3600

const SITE = 'https://www.softplaynearme.co.uk'
const URL = `${SITE}/soft-play-prices`

function fmtDate(iso: string | null): string {
  if (!iso) return '—'
  const d = new Date(`${iso.slice(0, 10)}T00:00:00Z`)
  return Number.isNaN(d.getTime()) ? '—' : d.toLocaleDateString('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' })
}

function buildFaqs(s: PriceStats, venues: PricedVenue[]) {
  const free = venues.filter((v) => v.priceFrom === 0).length
  const faqs = [
    {
      question: 'How much does soft play cost in the UK?',
      answer:
        s.medianTop != null
          ? `Across the ${s.count} UK soft play centres whose prices we have checked, the highest published child price runs from ${gbp(s.cheapestTop!)} to ${gbp(s.dearestTop!)}, and the middle value is ${gbp(s.medianTop)}. Many centres charge less for babies, toddlers and off-peak weekday sessions, so the lowest price each one publishes is often well under that.`
          : 'We do not yet hold enough checked prices to give a UK figure.',
    },
    {
      question: 'Where can I find cheap soft play?',
      answer: `Sort the table on this page by price. ${s.topUnder10} of the ${s.count} centres listed charge under £10 for every child ticket they publish, and ${s.topUnder5} charge under £5. Term-time weekday mornings are the cheapest time at most centres that have peak pricing. Council leisure centres and community-run sessions also tend to be cheaper than large commercial centres.`,
    },
    {
      question: 'Is soft play free for babies?',
      answer:
        free > 0
          ? `Some centres let very young babies in free with a paying adult, but not all. In our list, ${free} ${free === 1 ? 'centre lists' : 'centres list'} a free ticket in its published prices; others charge a small baby price. The price notes in the table quote what each centre publishes.`
          : 'Some centres let very young babies in free with a paying adult, and others charge a small baby price. The price notes in the table quote what each centre publishes.',
    },
    {
      question: 'Do adults pay at soft play?',
      answer:
        'Usually not, or only a small charge, but it varies. Some centres charge adults £1 to £3, some include one adult in the child’s ticket, and a few charge every adult. Check the price note for each centre, or ask before you go.',
    },
    {
      question: 'How up to date are these prices?',
      answer:
        'Each row shows the month the centre’s details were last checked. Prices change, especially in January and before the summer holidays, so confirm on the centre’s own website before you travel.',
    },
  ]
  return faqs
}

export async function generateMetadata(): Promise<Metadata> {
  const venues = await getPricedVenues()
  const s = priceStats(venues)
  const title = `Soft Play Prices UK: ${s.count} Centres Compared (2026)`
  const description = trimMeta(
    `How much is soft play? Checked child prices at ${s.count} UK centres${s.medianTop != null ? `, typically up to ${gbp(s.medianTop)} a child` : ''}. Find cheap soft play, baby prices and adult charges.`,
  )
  return {
    title: { absolute: `${title} | Soft Play Near Me` },
    description,
    alternates: { canonical: URL },
    openGraph: { title, description, url: URL, type: 'website' },
  }
}

export default async function SoftPlayPricesPage() {
  const venues = await getPricedVenues()
  const s = priceStats(venues)
  const faqs = buildFaqs(s, venues)

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Breadcrumbs items={[{ label: 'Soft play prices' }]} />
      <JsonLd data={buildBreadcrumbSchema([{ name: 'Home', url: SITE }, { name: 'Soft play prices', url: URL }])} />
      {buildFAQSchema(faqs) && <JsonLd data={buildFAQSchema(faqs)!} />}

      <main id="main-content" className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">Soft Play Prices in the UK</h1>
        <p className="mt-3 text-sm font-medium text-slate-600">
          {s.count} centres in {s.places} towns and cities, with prices taken from each centre’s own website
        </p>

        <div className="mt-6 space-y-4 leading-relaxed text-slate-700">
          <p>
            Soft play prices are hard to compare: most centres price by age, many charge more at weekends and in school
            holidays, and some charge adults. This page lists every centre whose prices we have checked on its own
            website, cheapest first, with the centre’s own price notes so you can see what the numbers mean.
          </p>
          {s.medianTop != null && (
            <p>
              <strong>In short:</strong> the highest child price these centres publish ranges from {gbp(s.cheapestTop!)} to{' '}
              {gbp(s.dearestTop!)}, with a middle value of {gbp(s.medianTop)}. {s.topUnder10} of {s.count} never charge
              more than £10 for a child. Baby and off-peak prices are lower: the middle value of each centre’s cheapest
              ticket is {gbp(s.medianFrom!)}.
            </p>
          )}
          <p className="text-sm text-slate-500">
            “From” is the lowest price a centre publishes (often a baby or term-time weekday price). “Up to” is the
            highest child price it publishes (often weekends, holidays or older children). We list a price only when it
            came from the centre’s own prices page. Prices we could not trace to a source are left out.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-3 text-sm">
          <Link href="/tools/soft-play-cost-calculator" className="rounded-md bg-purple-600 px-4 py-2 font-semibold text-white hover:bg-purple-700">
            Work out a family visit’s cost
          </Link>
          <Link href="/blog/soft-play-party-cost-uk" className="rounded-md border border-slate-300 px-4 py-2 text-slate-700 hover:bg-slate-50">
            Party prices
          </Link>
        </div>

        <div className="mt-8 overflow-x-auto rounded-lg border border-slate-200">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <caption className="sr-only">Published soft play prices, cheapest first</caption>
            <thead className="bg-slate-50 text-left text-slate-700">
              <tr>
                <th scope="col" className="px-3 py-2 font-semibold">Centre</th>
                <th scope="col" className="px-3 py-2 font-semibold">From</th>
                <th scope="col" className="px-3 py-2 font-semibold">Up to</th>
                <th scope="col" className="px-3 py-2 font-semibold">What the centre publishes</th>
                <th scope="col" className="px-3 py-2 font-semibold">Checked</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {venues.map((v) => (
                <tr key={`${v.citySlug}/${v.slug}`} className="align-top">
                  <td className="px-3 py-2">
                    <Link href={`/soft-play/${v.citySlug}/${v.slug}`} className="font-medium text-slate-900 hover:text-purple-700 hover:underline">
                      {v.name}
                    </Link>
                    <div className="text-xs text-slate-500">
                      <Link href={`/soft-play/${v.citySlug}`} className="hover:underline">{v.cityName}</Link>
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-3 py-2">{gbp(v.priceFrom)}</td>
                  <td className="whitespace-nowrap px-3 py-2">{v.priceTo != null && v.priceTo !== v.priceFrom ? gbp(v.priceTo) : '—'}</td>
                  <td className="px-3 py-2 text-slate-600">{v.note ?? 'Prices vary by age and time; see the venue page.'}</td>
                  <td className="whitespace-nowrap px-3 py-2 text-slate-500">{fmtDate(v.verifiedAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold text-slate-900">How to pay less for soft play</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-700">
            <li>Go on a term-time weekday. Where centres have peak pricing, weekday daytime sessions in term time are the cheapest.</li>
            <li>Check whether babies and non-walkers are free or cheaper. Several centres above charge little or nothing for under-1s.</li>
            <li>Book online if the centre offers it. Some centres charge less for pre-booked tickets than at the door.</li>
            <li>Look at council leisure centres and community sessions, which are often cheaper than large commercial centres.</li>
            <li>Ask about sibling tickets, toddler clubs and loyalty or membership cards if you go often.</li>
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold text-slate-900">Questions parents ask</h2>
          <dl className="mt-4 space-y-5">
            {faqs.map((f) => (
              <div key={f.question}>
                <dt className="font-semibold text-slate-800">{f.question}</dt>
                <dd className="mt-1 leading-relaxed text-slate-700">{f.answer}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-12 rounded-lg border border-slate-200 p-6">
          <h2 className="text-xl font-semibold text-slate-900">Related</h2>
          <ul className="mt-3 space-y-2">
            <li><Link href="/tools/soft-play-cost-calculator" className="text-purple-700 hover:underline">Soft play family cost calculator</Link></li>
            <li><Link href="/tools/party-cost-calculator" className="text-purple-700 hover:underline">Soft play party cost calculator</Link></li>
            <li><Link href="/blog/soft-play-age-limits-uk" className="text-purple-700 hover:underline">What age is soft play for?</Link></li>
            <li><Link href="/baby-soft-play" className="text-purple-700 hover:underline">Baby soft play near you</Link></li>
            <li><Link href="/toddler-soft-play" className="text-purple-700 hover:underline">Toddler soft play near you</Link></li>
          </ul>
          <p className="mt-4 text-sm text-slate-600">
            Run a soft play centre that isn’t listed here? <Link href="/add-venue" className="text-purple-700 hover:underline">Claim or add your listing</Link> and
            add your prices. Spotted an out-of-date price? Use “Report an issue” on the venue’s page.
          </p>
        </section>
      </main>
      <Footer />
    </div>
  )
}
