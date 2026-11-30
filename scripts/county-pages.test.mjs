// County pages (lib/counties.ts): membership comes from ONS geography, and every
// configured county has enough venues in the static export to deserve a page.
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { registerTsResolver } from './ts-resolve-hook.mjs'

const canStripTypes = process.features.typescript !== false && Number(process.versions.node.split('.')[0]) >= 22
registerTsResolver()
const skip = canStripTypes ? false : 'needs Node >= 22.18 (built-in TypeScript type stripping)'

const venues = JSON.parse(fs.readFileSync(new URL('../data/generated/venues.json', import.meta.url), 'utf8'))
const cities = JSON.parse(fs.readFileSync(new URL('../data/cities.json', import.meta.url), 'utf8'))
const VISIBLE = ['indoor', 'pub']

test('county slugs are unique and never collide with a town slug', { skip }, async () => {
  const { COUNTIES } = await import('../lib/counties.ts')
  const slugs = COUNTIES.map((c) => c.slug)
  assert.equal(new Set(slugs).size, slugs.length)
  const towns = new Set([...cities.map((c) => c.slug), ...venues.map((v) => v.townSlug), 'county'])
  for (const s of slugs) assert.ok(!towns.has(s), `${s} is also a town slug`)
})

test('every configured ONS name matches at least one venue (catches typos)', { skip }, async () => {
  const { COUNTIES } = await import('../lib/counties.ts')
  const districts = new Set(venues.map((v) => v.onsDistrict).filter(Boolean))
  const counties = new Set(venues.map((v) => v.onsCounty).filter(Boolean))
  for (const c of COUNTIES) {
    for (const d of c.districts) assert.ok(districts.has(d), `${c.slug}: no venue in district "${d}"`)
    for (const a of c.adminCounties) assert.ok(counties.has(a), `${c.slug}: no venue in county "${a}"`)
  }
})

test('each county page has enough venues across more than one area', { skip }, async () => {
  const { COUNTIES, MIN_COUNTY_VENUES, inCounty } = await import('../lib/counties.ts')
  for (const c of COUNTIES) {
    const listed = venues.filter((v) => VISIBLE.includes(v.venueType ?? 'indoor') && inCounty(c, { ons_district: v.onsDistrict, ons_county: v.onsCounty }))
    assert.ok(listed.length >= MIN_COUNTY_VENUES, `${c.slug} has ${listed.length}`)
    assert.ok(new Set(listed.map((v) => v.onsDistrict)).size >= 2, `${c.slug} has one area`)
  }
})

test('membership uses ONS geography, not the hub a venue is filed under', { skip }, async () => {
  const { getCounty, inCounty, countyFor, districtLabel } = await import('../lib/counties.ts')
  const lincs = getCounty('lincolnshire')
  assert.ok(inCounty(lincs, { ons_district: 'North Lincolnshire', ons_county: null })) // Scunthorpe
  assert.ok(inCounty(lincs, { ons_district: 'West Lindsey', ons_county: 'Lincolnshire' }))
  assert.ok(!inCounty(lincs, { ons_district: 'Newark and Sherwood', ons_county: 'Nottinghamshire' }))
  assert.equal(countyFor({ ons_district: 'Newark and Sherwood', ons_county: 'Nottinghamshire' })?.slug, 'nottinghamshire')
  assert.equal(countyFor({ ons_district: 'Kingston upon Hull, City of', ons_county: null })?.slug, 'east-yorkshire')
  assert.equal(countyFor({ ons_district: null, ons_county: null }), undefined)
  assert.equal(districtLabel('Kingston upon Hull, City of'), 'Hull')
  assert.equal(districtLabel('St. Helens'), 'St Helens')
})

test('county FAQs are computed from the venues given', { skip }, async () => {
  const { getCounty, countyFaqs } = await import('../lib/counties.ts')
  const v = (name, extra = {}) => ({ name, slug: name, city_slug: 'x', ons_district: 'Leeds', rating: 4.5, reviews_count: 60, ...extra })
  const faqs = countyFaqs(getCounty('west-yorkshire'), [v('A', { toddler_area: true }), v('B'), v('C', { ons_district: 'Bradford', parties: true })])
  assert.match(faqs[0].answer, /We list 3 soft play centres in West Yorkshire, across 2 local council areas/)
  assert.ok(faqs.some((f) => /toddler soft play/.test(f.question) && /1 of the 3 venues listed here qualifies: A\./.test(f.answer)))
  assert.ok(faqs.some((f) => /birthday parties/.test(f.question) && /: C\./.test(f.answer)))
  assert.ok(!faqs.some((f) => /SEN/.test(f.question)), 'no SEN question without SEN venues')
})
