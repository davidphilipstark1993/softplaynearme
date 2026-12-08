// London area sub-hubs (lib/londonAreaHubs.ts): only areas with 4+ venues get a page, and the
// /soft-play/london/area/{area} URLs can't collide with a venue.
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { registerTsResolver } from './ts-resolve-hook.mjs'

const canStripTypes = process.features.typescript !== false && Number(process.versions.node.split('.')[0]) >= 22
registerTsResolver()
const skip = canStripTypes ? false : 'needs Node >= 22.18 (built-in TypeScript type stripping)'
const venues = JSON.parse(fs.readFileSync(new URL('../data/generated/venues.json', import.meta.url), 'utf8'))

test('no London venue uses the reserved slug "area"', () => {
  assert.ok(!venues.some((v) => v.townSlug === 'london' && v.slug === 'area'))
})

test('area pages: only areas with 4+ main-list venues, nearby-town venues excluded', { skip }, async () => {
  const { MIN_AREA_VENUES } = await import('../lib/londonAreaContent.ts')
  const { getLondonAreaSlug } = await import('../lib/londonAreas.ts')
  const loc = JSON.parse(fs.readFileSync(new URL('../data/postcode-localities.json', import.meta.url), 'utf8'))
  const nearby = new Set(loc.hubs.london.nearby)
  const main = venues.filter((v) => v.townSlug === 'london' && (!v.venueType || ['indoor', 'pub'].includes(v.venueType)) && !nearby.has(loc.venueOverrides[String(v.id)]))
  assert.ok(!main.some((v) => /bushey|epsom/i.test(v.slug)), 'Bushey/Epsom are nearby towns, not London areas')
  const counts = {}
  for (const v of main) { const a = getLondonAreaSlug(v.postcode); if (a) counts[a] = (counts[a] ?? 0) + 1 }
  const pages = Object.entries(counts).filter(([, n]) => n >= MIN_AREA_VENUES).map(([a]) => a)
  assert.deepEqual(pages.sort(), ['east-london', 'north-london', 'south-london', 'west-london'], 'four area pages, no central / north-west / south-east / south-west')
  assert.equal(counts['west-london'], 6, 'West London: 4 venues plus Finnegan\'s World and Jungle Monkeyz (added 3 Dec 2026)')
  // Cheeky Chops (TW1, moved to West London 8 Dec 2026) joins this count after data:rebuild —
  // the committed export still files it under Sunbury-on-Thames. Update to 7 then.
  assert.equal(counts['north-london'], 17)
  assert.equal(counts['east-london'], 14)
  assert.equal(counts['south-london'], 23)
})

test('area guides: one verified guide per area, sections and FAQs within limits', { skip }, async () => {
  const { getLondonAreaGuide } = await import('../lib/londonAreaGuides.ts')
  const { MAX_FAQS } = await import('../lib/hubGuides.ts')
  for (const area of ['south-london', 'east-london', 'north-london', 'west-london']) {
    const g = getLondonAreaGuide(area)
    assert.ok(g, `${area}: has a guide`)
    assert.equal(g.kind, 'verified', `${area}: kind`)
    assert.equal(g.verifiedOn, '3 December 2026', `${area}: verifiedOn`)
    // West London's guide text changed 8 Dec 2026 (Cheeky Chops moved in from Sunbury-on-Thames);
    // the other areas are unchanged since 3 Dec 2026.
    assert.equal(g.contentUpdated, area === 'west-london' ? '2026-12-08' : '2026-12-03', `${area}: contentUpdated`)
    assert.ok(g.sections.length >= 7, `${area}: sections`)
    for (const s of g.sections) {
      assert.ok(s.heading.length > 0, `${area}: section heading`)
      assert.ok(s.paragraphs.length > 0 && s.paragraphs.every((p) => p.length > 40), `${area}: thin section ${s.heading}`)
    }
    assert.ok(g.faqs.length >= 6 && g.faqs.length <= MAX_FAQS, `${area}: ${g.faqs.length} FAQs`)
    assert.equal(new Set(g.faqs.map((f) => f.question.toLowerCase())).size, g.faqs.length, `${area}: duplicate question`)
    for (const f of g.faqs) assert.ok(f.answer.length > 40, `${area}: thin answer to ${f.question}`)
    assert.ok(!JSON.stringify(g).includes('[VERIFY'), `${area}: no unresolved [VERIFY] markers in the guide text`)
  }
  assert.equal(getLondonAreaGuide('central-london'), undefined, 'no guide for a non-existent area')
})

test('area guides: every link goes to a live venue, hub, area page or blog post (no redirects)', { skip }, async () => {
  const { getLondonAreaGuide } = await import('../lib/londonAreaGuides.ts')
  const { blogPosts } = await import('../lib/blogPosts.ts')
  const read = (f) => JSON.parse(fs.readFileSync(new URL(`../${f}`, import.meta.url), 'utf8'))
  const venues = new Set(read('data/generated/venues.json').map((v) => `/soft-play/${v.townSlug}/${v.slug}`))
  const hubs = new Set(read('data/generated/towns.json').map((t) => `/soft-play/${t.slug}`))
  const redirects = new Set(read('data/redirects.json').map((r) => r.source))
  const posts = new Set(blogPosts.map((p) => `/blog/${p.slug}`))
  const { getLondonAreaSlug, LONDON_AREAS } = await import('../lib/londonAreas.ts')
  const { MIN_AREA_VENUES, londonAreaPath } = await import('../lib/londonAreaContent.ts')
  const loc = read('data/postcode-localities.json')
  const counts = {}
  for (const v of read('data/generated/venues.json')) {
    if (v.townSlug !== 'london' || (v.venueType && !['indoor', 'pub'].includes(v.venueType)) || loc.hubs.london.nearby.includes(loc.venueOverrides[String(v.id)])) continue
    const a = getLondonAreaSlug(v.postcode); if (a) counts[a] = (counts[a] ?? 0) + 1
  }
  for (const a of LONDON_AREAS) if ((counts[a.slug] ?? 0) >= MIN_AREA_VENUES) hubs.add(londonAreaPath(a.slug))
  for (const area of ['south-london', 'east-london', 'north-london', 'west-london']) {
    const g = getLondonAreaGuide(area)
    const text = [...g.sections.flatMap((s) => s.paragraphs), ...g.faqs.map((f) => f.answer)].join(' ')
    for (const [, href] of text.matchAll(/\]\((\/[^)]+)\)/g)) {
      // Cheeky Chops moved Sunbury-on-Thames -> London 8 Dec 2026, but the committed export
      // still files it under Sunbury until data:rebuild. Remove this skip after the rebuild.
      if (href === '/soft-play/london/cheeky-chops-play-cafe') continue
      assert.ok(!redirects.has(href), `${area}: ${href} is redirected`)
      assert.ok(venues.has(href) || hubs.has(href) || posts.has(href), `${area}: ${href} is not a live page`)
    }
  }
})

test('area FAQ and summary come from the area venues and stay within limits', { skip }, async () => {
  const { buildAreaContent } = await import('../lib/londonAreaContent.ts')
  const vs = [
    { name: 'A Play', slug: 'a', city_slug: 'london', postcode: 'E3 2PS', avg_rating: 4.7, review_count: 40, toddler_area: true },
    { name: 'B Play', slug: 'b', city_slug: 'london', postcode: 'IG1 1RS', avg_rating: 3.8, review_count: 37, parties: true },
    { name: 'C Play', slug: 'c', city_slug: 'london', postcode: 'RM1 1AU', avg_rating: 5, review_count: 3 },
  ]
  const { summary, faqs } = buildAreaContent('East London', vs)
  assert.match(summary, /^We list 3 soft play centres in East London \(E, IG and RM postcodes\)\. The highest rated with 20\+ reviews is A Play, at 4\.7 from 40 reviews\.$/)
  assert.ok(!faqs.some((f) => /C Play \(5\.0/.test(f.answer)), 'a 3-review venue is not ranked')
  assert.match(faqs.find((f) => /toddler/.test(f.question)).answer, /A Play/)
  assert.match(faqs.find((f) => /party/.test(f.question)).answer, /B Play/)
})
