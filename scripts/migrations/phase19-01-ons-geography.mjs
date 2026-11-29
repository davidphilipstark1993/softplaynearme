#!/usr/bin/env node
/**
 * phase19-01: store each venue's ONS local authority (admin district and, in two-tier
 * areas, county) so county pages can list venues by where they really are.
 *
 * Why not the existing `county` column: it came from mixed sources and is wrong in
 * places (Scunthorpe and Grimsby filed under South Yorkshire, Newark under
 * Lincolnshire). These two columns come only from ONS data via postcodes.io:
 *   ons_district  admin_district, e.g. "North Kesteven", "Kingston upon Hull, City of"
 *   ons_county    admin_county (two-tier areas only), e.g. "Lincolnshire"; null for
 *                 unitary and metropolitan districts
 * The existing `county` column is left as it is.
 *
 * Lookup order: the venue's postcode, then (for a terminated or missing postcode) the
 * nearest live postcode to its stored coordinates. Venues with neither stay null and
 * simply don't appear on county pages.
 *
 *   node scripts/migrations/phase19-01-ons-geography.mjs            # dry run: counts only
 *   node scripts/migrations/phase19-01-ons-geography.mjs --execute  # add columns, fill nulls
 *   node scripts/migrations/phase19-01-ons-geography.mjs --execute --all   # refresh every venue
 *
 * Safe to re-run: it adds the columns only if missing and, without --all, fills only
 * venues that have no ons_district yet (e.g. newly added venues).
 */
import { getPool, EXECUTE } from './_lib.mjs'

const ALL = process.argv.includes('--all')
const API = 'https://api.postcodes.io'
const norm = (p) => (p || '').trim().toUpperCase().replace(/\s+/g, ' ')

const pool = await getPool()
const { rows: cols } = await pool.query(
  `SELECT column_name FROM information_schema.columns WHERE table_name = 'venues' AND column_name IN ('ons_district', 'ons_county')`,
)
const hasCols = cols.length === 2
if (EXECUTE && !hasCols) {
  await pool.query('ALTER TABLE venues ADD COLUMN IF NOT EXISTS ons_district text, ADD COLUMN IF NOT EXISTS ons_county text')
  console.log('added columns ons_district, ons_county')
}
const where = ALL || !hasCols ? 'is_active = true' : 'is_active = true AND ons_district IS NULL'
const { rows } = await pool.query(`SELECT id, postcode, lat, lng FROM venues WHERE ${where}`)
console.log(`venues to look up: ${rows.length}`)

const byPostcode = new Map()
const postcodes = [...new Set(rows.map((r) => norm(r.postcode)).filter(Boolean))]
for (let i = 0; i < postcodes.length; i += 100) {
  const res = await fetch(`${API}/postcodes`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ postcodes: postcodes.slice(i, i + 100) }),
  }).then((r) => r.json())
  for (const x of res.result ?? []) if (x.result) byPostcode.set(norm(x.query), x.result)
}

const found = []
let viaCoords = 0
for (const r of rows) {
  let hit = byPostcode.get(norm(r.postcode))
  if (!hit && r.lat != null && r.lng != null) {
    const res = await fetch(`${API}/postcodes?lon=${r.lng}&lat=${r.lat}&limit=1&radius=500`).then((x) => x.json())
    hit = res.result?.[0]
    if (hit) viaCoords++
  }
  if (hit?.admin_district) found.push({ id: r.id, district: hit.admin_district, county: hit.admin_county ?? null })
}
console.log(`resolved ${found.length} of ${rows.length} (${viaCoords} from coordinates); unresolved ${rows.length - found.length}`)

if (EXECUTE && found.length) {
  const client = await pool.connect()
  try {
    await client.query('BEGIN')
    for (const f of found) {
      await client.query('UPDATE venues SET ons_district = $2, ons_county = $3 WHERE id = $1', [f.id, f.district, f.county])
    }
    await client.query('COMMIT')
  } catch (e) {
    await client.query('ROLLBACK')
    throw e
  } finally {
    client.release()
  }
  console.log(`updated ${found.length}`)
}
await pool.end()
if (!EXECUTE) console.log('Dry run: nothing written. Re-run with --execute.')
