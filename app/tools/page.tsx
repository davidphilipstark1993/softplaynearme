import type { Metadata } from 'next'
import Link from 'next/link'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Breadcrumbs } from '@/components/layout/Breadcrumbs'
import { JsonLd } from '@/components/seo/JsonLd'
import { buildBreadcrumbSchema } from '@/lib/schema'

const SITE = 'https://www.softplaynearme.co.uk'
const URL = `${SITE}/tools`

export const metadata: Metadata = {
  title: { absolute: 'Soft Play Tools: Cost Calculators and Finders | Soft Play Near Me' },
  description: 'Free tools for planning soft play: family visit and party cost calculators, a price comparison, and finders for baby, toddler, SEN and party venues.',
  alternates: { canonical: URL },
}

const TOOLS = [
  { href: '/tools/soft-play-cost-calculator', title: 'Family visit cost calculator', text: 'What a visit costs per trip, month and year, and whether a play pass pays off.' },
  { href: '/tools/party-cost-calculator', title: 'Party cost calculator', text: 'A per-child party package against exclusive hire, with food, cake and party bags.' },
  { href: '/soft-play-prices', title: 'Soft play price comparison', text: 'Checked child, baby and adult prices at UK centres, cheapest first.' },
  { href: '/search', title: 'Soft play search', text: 'Search by town or postcode and filter by facilities.' },
  { href: '/baby-soft-play', title: 'Baby soft play finder', text: 'Venues with a baby area or under-1s space, by region.' },
  { href: '/toddler-soft-play', title: 'Toddler soft play finder', text: 'Venues with a separate toddler area, by region.' },
  { href: '/sen-soft-play', title: 'SEN session finder', text: 'Venues with SEN sessions or confirmed SEN-friendly facilities.' },
  { href: '/soft-play-parties', title: 'Party venue finder', text: 'Soft play centres that host birthday parties.' },
  { href: '/play-cafes', title: 'Play café finder', text: 'Smaller play cafés for babies and under-5s.' },
  { href: '/role-play-centres', title: 'Role-play finder', text: 'Role-play villages and centres with a role-play area.' },
]

export default function ToolsPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <Breadcrumbs items={[{ label: 'Tools' }]} />
      <JsonLd data={buildBreadcrumbSchema([{ name: 'Home', url: SITE }, { name: 'Tools', url: URL }])} />
      <main id="main-content" className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">Soft Play Planning Tools</h1>
        <p className="mt-4 text-slate-700">
          Calculators and finders built on the venue data we hold. Calculations are estimates from the prices you enter;
          finders list only venues where a facility has been confirmed.
        </p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {TOOLS.map((t) => (
            <li key={t.href} className="rounded-lg border border-slate-200 bg-white p-5 hover:border-purple-300">
              <Link href={t.href} className="text-lg font-semibold text-purple-700 hover:underline">{t.title}</Link>
              <p className="mt-1 text-sm text-slate-600">{t.text}</p>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </div>
  )
}
