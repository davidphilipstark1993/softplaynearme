#!/usr/bin/env node
/**
 * Rebuild static JSON files from the database
 *
 * Updates data/generated/venues.json, towns.json, venuesByTown.json
 * with the latest enriched data from the database including:
 * - Google ratings and review counts
 * - Facilities (cafe, parking, parties, etc.)
 * - Descriptions
 * - Opening hours
 * - Postcodes and coordinates
 *
 * Usage:
 *   node scripts/rebuild-static-json.mjs
 */

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import pg from 'pg'
import { ensureOnsColumns, fillOns } from './lib/ons-fill.mjs'

const { Pool } = pg
const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.join(__dirname, '..')
const OUTPUT_DIR = path.join(ROOT, 'data', 'generated')

const DB_URL = process.env.DATABASE_URL
if (!DB_URL) {
  console.error('DATABASE_URL is not set. Export it or run via a tool that loads .env.local.')
  process.exit(1)
}

// Keep in step with VISIBLE_VENUE_TYPES in lib/venueTypes.ts (the single source
// of truth for what counts as genuine soft play).
const VISIBLE_VENUE_TYPES = ['indoor', 'pub']

// Importer junk that must never come back from the previous export ("nan", Google's
// placeholder icons stored as photos). See scripts/migrations/phase18-01-adsense-cleanup.mjs.
const JUNK = new Set(['nan', 'https://nan', 'http://nan', 'undefined', 'null', 'none', 'n/a'])
const PLACEHOLDER_IMAGE = /ssl\.gstatic\.com\/local\/servicebusiness\/default_user|maps\.gstatic\.com\/tactile\/pane\/result-no-thumbnail/
const real = (v) => (typeof v === 'string' && JUNK.has(v.trim().toLowerCase()) ? '' : v)

function slugify(text) {
  return text.toString().toLowerCase().trim()
    .replace(/&/g, 'and').replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-').replace(/-+/g, '-').replace(/^-+|-+$/g, '')
}

async function main() {
  console.log('Rebuilding static JSON from database...')

  const pool = new Pool({ connectionString: DB_URL, ssl: { rejectUnauthorized: false } })
  const client = await pool.connect()
  // County pages need each venue's ONS area; fill new venues and changed postcodes first.
  // A postcodes.io outage must not block the rebuild.
  try {
    await ensureOnsColumns(client)
    await fillOns(client)
  } catch (e) {
    console.warn('ONS geography fill skipped:', e.message)
  }

  // Fetch all non-closed, active venues. is_active (added in phase 6-01) is the
  // real public-visibility switch — the live site filters on it everywhere, so
  // the export must too, or hub pages (live DB) and the statically-built
  // homepage (this export) report different venue counts.
  const { rows: dbVenues } = await client.query(`
    SELECT
      id, name, slug, city_slug, town, address, postcode, lat, lng,
      phone, website, description, opening_hours_text,
      rating, reviews_count,
      cafe, parking, parties, toddler_area, baby_area, sen_friendly,
      wheelchair_access, free_wifi, has_outdoor_play, has_party_rooms,
      has_sen_sessions, has_role_play, has_multi_level_play,
      google_maps_url, google_place_id, category, notes,
      last_verified_at, price_from, price_to, pricing_hint,
      main_image_url, featured, venue_type, ons_district, ons_county,
      age_range_min, age_range_max, description_source, has_soft_play
    FROM venues
    WHERE status IS DISTINCT FROM 'closed_permanently'
      AND is_active = true
    ORDER BY city_slug, name
  `)

  client.release()
  await pool.end()

  console.log(`Found ${dbVenues.length} venues in database`)

  // Build a map of all existing static venues to preserve data not in DB
  let existingStatic = []
  try {
    const existingPath = path.join(OUTPUT_DIR, 'venues.json')
    if (fs.existsSync(existingPath)) {
      existingStatic = JSON.parse(fs.readFileSync(existingPath, 'utf8'))
    }
  } catch {}
  const existingByKey = new Map(existingStatic.map(v => [`${v.townSlug}/${v.slug}`, v]))

  // Hub display names: data/cities.json, then the previous export's towns.json, so a
  // rebuild never turns "Sunbury-on-Thames" into titleCase's "Sunbury On Thames".
  const readJson = (f) => { try { return JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8')) } catch { return [] } }
  const hubName = new Map([
    ...readJson('data/generated/towns.json').map(t => [t.slug, t.name]),
    ...readJson('data/cities.json').map(c => [c.slug, c.name]),
  ])

  // Transform DB venues to static format
  const allVenues = dbVenues.map(v => {
    const townSlug = v.city_slug || slugify(v.town || '')
    const existingKey = `${townSlug}/${v.slug}`
    const existing = existingByKey.get(existingKey) || {}

    return {
      id: v.id,
      town: hubName.get(townSlug) || v.town || titleCase(townSlug),
      townSlug,
      name: v.name,
      slug: v.slug,
      // Trust the DB's address directly — no fallback to the previous
      // static export. That fallback used to silently resurrect stale
      // corrupted values (literal "nan", leaked Google status text) after
      // scripts/migrations/phase2-06-clean-corrupted-addresses.mjs had
      // explicitly nulled them in the DB, defeating the cleanup on every
      // subsequent rebuild.
      address: real(v.address) || '',
      postcode: real(v.postcode) || real(existing.postcode) || '',
      lat: v.lat || null,
      lng: v.lng || null,
      phone: real(v.phone) || real(existing.phone) || '',
      website: real(v.website) || real(existing.website) || '',
      mapsUrl: real(existing.mapsUrl) || real(v.google_maps_url) || '',
      googlePlaceId: v.google_place_id || '',
      category: v.category || existing.category || 'Indoor playground',
      description: v.description || '',
      openingHoursText: v.opening_hours_text || '',
      rating: v.rating ? Number(v.rating) : null,
      reviewCount: v.reviews_count || null,
      // Facilities
      cafe: Boolean(v.cafe),
      parking: Boolean(v.parking),
      parties: Boolean(v.parties),
      toddlerArea: Boolean(v.toddler_area),
      babyArea: Boolean(v.baby_area),
      senFriendly: Boolean(v.sen_friendly),
      wheelchairAccess: Boolean(v.wheelchair_access),
      freeWifi: Boolean(v.free_wifi),
      hasOutdoorPlay: Boolean(v.has_outdoor_play),
      hasPartyRooms: Boolean(v.has_party_rooms),
      hasSenSessions: Boolean(v.has_sen_sessions),
      hasRolePlay: Boolean(v.has_role_play),
      hasMultiLevelPlay: Boolean(v.has_multi_level_play),
      // Pricing
      priceFrom: v.price_from || null,
      priceTo: v.price_to || null,
      pricingHint: v.pricing_hint || '',
      // Images
      mainImageUrl: real(v.main_image_url) && !PLACEHOLDER_IMAGE.test(v.main_image_url) ? v.main_image_url : null,
      featured: Boolean(v.featured),
      // See lib/venueTypes.ts — null/'indoor' means genuine soft play.
      venueType: v.venue_type || 'indoor',
      // Facts and provenance read by lib/indexing.ts and lib/venueSummary.ts
      // (columns added by scripts/migrations/phase18-02-enrichment-schema.mjs).
      ageRangeMin: v.age_range_min ?? null,
      ageRangeMax: v.age_range_max ?? null,
      descriptionSource: v.description_source || null,
      hasSoftPlay: v.has_soft_play ?? null,
      // ONS local authority (scripts/migrations/phase19-01), used by county pages.
      onsDistrict: v.ons_district || null,
      onsCounty: v.ons_county || null,
      lastVerified: v.last_verified_at
        ? localDate(v.last_verified_at)
        : (existing.lastVerified || ''),
      notes: v.notes || existing.notes || '',
    }
  })

  // Group by town
  const venuesByTown = {}
  const townNames = {}

  for (const venue of allVenues) {
    const { townSlug, town } = venue
    if (!venuesByTown[townSlug]) {
      venuesByTown[townSlug] = []
      townNames[townSlug] = town
    }
    venuesByTown[townSlug].push(venue)
  }

  // Sort each town's venues by name
  for (const slug of Object.keys(venuesByTown)) {
    venuesByTown[slug].sort((a, b) => a.name.localeCompare(b.name))
  }

  // Build towns list
  const towns = Object.entries(venuesByTown)
    .map(([slug, venues]) => ({
      name: townNames[slug] || titleCase(slug),
      slug,
      // Genuine soft play only — matches the live DB query's venue_type
      // filter (lib/venueCounts.ts) so the count doesn't
      // flip-flop between what a fresh SOFTPLAY_STATIC_BUILD=1 deploy bakes
      // in and what ISR revalidation later computes from the live DB.
      venueCount: venues.filter(v => VISIBLE_VENUE_TYPES.includes(v.venueType)).length,
      avgRating: venues.filter(v => v.rating).length > 0
        ? (venues.reduce((s, v) => s + (v.rating || 0), 0) / venues.filter(v => v.rating).length).toFixed(1)
        : null,
    }))
    .sort((a, b) => a.name.localeCompare(b.name))

  // Write files
  fs.mkdirSync(OUTPUT_DIR, { recursive: true })

  const venuesPath = path.join(OUTPUT_DIR, 'venues.json')
  fs.writeFileSync(venuesPath, JSON.stringify(allVenues, null, 2))
  console.log(`Wrote ${allVenues.length} venues to venues.json`)

  const townsPath = path.join(OUTPUT_DIR, 'towns.json')
  fs.writeFileSync(townsPath, JSON.stringify(towns, null, 2))
  console.log(`Wrote ${towns.length} towns to towns.json`)

  const venuesByTownPath = path.join(OUTPUT_DIR, 'venuesByTown.json')
  fs.writeFileSync(venuesByTownPath, JSON.stringify(
    Object.fromEntries(Object.entries(venuesByTown).map(([slug, venues]) => [
      slug,
      { town: townNames[slug] || titleCase(slug), townSlug: slug, venues }
    ])),
    null, 2
  ))
  console.log('Wrote venuesByTown.json')

  // Stats
  const withRating = allVenues.filter(v => v.rating).length
  const withCafe = allVenues.filter(v => v.cafe).length
  const withParties = allVenues.filter(v => v.parties).length
  const withDesc = allVenues.filter(v => v.description).length

  console.log('\n--- Summary ---')
  console.log(`Total venues: ${allVenues.length}`)
  console.log(`With ratings: ${withRating} (${Math.round(withRating/allVenues.length*100)}%)`)
  console.log(`With descriptions: ${withDesc} (${Math.round(withDesc/allVenues.length*100)}%)`)
  console.log(`With cafe: ${withCafe}`)
  console.log(`With parties: ${withParties}`)
  console.log('\nDone! Static JSON files updated.')
}

// last_verified_at is a timestamp without time zone, which pg reads as local time;
// toISOString() would shift a BST midnight back to the previous day.
function localDate(d) {
  const t = new Date(d)
  return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`
}

function titleCase(str) {
  return str.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase())
}

main().catch(e => { console.error('Fatal:', e.message); process.exit(1) })
