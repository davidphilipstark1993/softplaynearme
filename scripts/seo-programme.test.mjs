import test from 'node:test'
import assert from 'node:assert/strict'
import { registerTsResolver } from './ts-resolve-hook.mjs'

const canStripTypes = Number(process.versions.node.split('.')[0]) >= 22
registerTsResolver()
const skip = canStripTypes ? false : 'needs Node >= 22.18 (built-in TypeScript type stripping)'

test('hubs: role play needs a confirmed flag or the venue’s own name', { skip }, async () => {
  const { HUBS } = await import('../lib/categoryHubs.ts')
  const m = HUBS['role-play-centres'].matches
  assert.equal(m({ name: 'Little Town Role Play', slug: 'x', city_slug: 'y' }), true)
  assert.equal(m({ name: 'Funhouse', slug: 'x', city_slug: 'y', has_role_play: true }), true)
  assert.equal(m({ name: 'Funhouse', slug: 'x', city_slug: 'y', role_play: false }), false)
})

test('hubs: trampoline parks match the venue type or name, and look beyond soft play types', { skip }, async () => {
  const { HUBS } = await import('../lib/categoryHubs.ts')
  const h = HUBS['trampoline-parks']
  assert.equal(h.anyVenueType, true)
  assert.equal(h.matches({ name: 'Jump Zone', slug: 'x', city_slug: 'y', venue_type: 'trampoline-park' }), true)
  assert.equal(h.matches({ name: 'Bounce Trampoline Centre', slug: 'x', city_slug: 'y', venue_type: 'indoor' }), true)
  assert.equal(h.matches({ name: 'Funhouse', slug: 'x', city_slug: 'y', venue_type: 'indoor' }), false)
})

test('prices: only sourced prices are trusted', { skip }, async () => {
  const { isTrustedPrice } = await import('../lib/priceData.ts')
  assert.equal(isTrustedPrice({ pricing_hint: 'Children 1–11 £8.50 peak / £6.50 off-peak', updated_by: 'x' }), true)
  assert.equal(isTrustedPrice({ pricing_hint: '£33', updated_by: 'enrich-all-websites' }), false)
  assert.equal(isTrustedPrice({ pricing_hint: null, updated_by: 'phase17-01-top30-verified-enrichment' }), true)
  assert.equal(isTrustedPrice({ pricing_hint: null, updated_by: null }), false)
})

test('prices: stats use each venue’s top child price, falling back to its only price', { skip }, async () => {
  const { priceStats, median } = await import('../lib/priceData.ts')
  const v = (from, to) => ({ name: 'a', slug: 'a', citySlug: 'c', cityName: 'C', priceFrom: from, priceTo: to, note: null, verifiedAt: null, website: null })
  const s = priceStats([v(2, 8), v(4, null), v(5, 12)])
  assert.equal(s.medianTop, 8)
  assert.equal(s.cheapestTop, 4)
  assert.equal(s.dearestTop, 12)
  assert.equal(s.topUnder5, 1)
  assert.equal(s.topUnder10, 2)
  assert.equal(median([1, 3]), 2)
  assert.equal(median([]), null)
})

test('seasonal: upcoming moments roll over the year end and are sorted', { skip }, async () => {
  const { upcomingMoments } = await import('../lib/seasonal.ts')
  const list = upcomingMoments(new Date('2026-12-28T10:00:00Z'), 60)
  assert.ok(list.length > 0)
  assert.equal(list[0].key, 'january')
  assert.equal(list[0].start.toISOString().slice(0, 10), '2027-01-02')
  for (let i = 1; i < list.length; i++) assert.ok(list[i].daysToStart >= list[i - 1].daysToStart)
  assert.ok(list.every((m) => m.daysToStart <= 60))
})

test('café filter pages: intro, details and FAQs come only from the listed venues', { skip }, async () => {
  const { buildFilterSections } = await import('../lib/filterIntro.ts')
  const venues = [
    { name: 'Alpha Play', cafe: true, toddler_area: true },
    { name: 'Beta Play', cafe: true, parties: true },
    { name: 'Gamma Play', cafe: true },
  ]
  const s = buildFilterSections('with-cafe', 'Testtown', venues, 10)
  assert.equal(s.intro, '3 of the 10 soft play venues we list in Testtown have a café: Alpha Play, Beta Play and Gamma Play.')
  assert.ok(s.details.some((d) => d === 'Alpha Play also has a separate toddler area.'))
  assert.ok(s.details.some((d) => d === 'Beta Play also hosts birthday parties.'))
  // The generic "which has a café" line is pointless on a page where every venue has one.
  assert.ok(!s.details.some((d) => /All of them have a café/.test(d)))
  assert.ok(!s.faqs.some((f) => /has a café\?$/.test(f.question)))
  for (const f of s.faqs) assert.ok(f.answer.includes('Play'), f.question)
})

test('café filter pages: title and description are built from the town’s own count', { skip }, async () => {
  const { buildFilterMeta } = await import('../lib/filterMeta.ts')
  const m = buildFilterMeta('with-cafe', 'York', 'North Yorkshire', [], 0)
  assert.match(m.title, /^Soft Play with a Café in York/)
  assert.ok(m.description.length <= 160)
})
