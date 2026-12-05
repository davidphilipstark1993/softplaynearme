#!/usr/bin/env node
/**
 * phase21-01: listing fixes found while writing the batch 8 town guides (5 Dec 2026).
 * Each one is confirmed by the venue's own website on that date.
 *
 * - #2054 Bears Little Play (Guildford hub): its own FAQ describes a soft play equipment hire and
 *   event business that travels across Surrey, Sussex and Hampshire, not a venue you visit.
 *   venue_type -> 'mobile-hire' (noindex, dropped from town lists, URL unchanged).
 * - #189 The Secret Realm Scarborough (Bridlington hub): thesecretrealmscarborough.co.uk says it
 *   "has now closed" and that Play Planet Scarborough is here; Play Planet's site gives the same
 *   address (5-8 Newchase Court, Hopper Hill Road, YO11 3YS). Name and website updated, slug kept.
 * - #421 Kids Kingdom Soft Play (Namco Funscape), Tamworth: NAMCO's own page describes a PAC-MAN
 *   themed soft play centre with 90-minute sessions for under-8s. venue_type 'family-attraction'
 *   -> 'indoor', so it is listed with Tamworth's other soft play.
 *
 * None is claimed, featured or owner-submitted (checked 5 Dec 2026). Rows are matched by id AND
 * slug AND city_slug AND the old value, so a row that changed since is skipped.
 *
 *   node scripts/migrations/phase21-01-guides-batch8-fixes.mjs            # dry run
 *   node scripts/migrations/phase21-01-guides-batch8-fixes.mjs --execute  # backup, then write
 *
 * Undo: restore name / website / venue_type from the backup in scripts/output/backups.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { getPool, EXECUTE } from './_lib.mjs'

const TAG = 'phase21-01'
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')

const FIXES = [
  {
    id: 2054, city: 'guildford', slug: 'bears-little-play',
    expect: { venue_type: 'indoor' },
    set: { venue_type: 'mobile-hire' },
    note: 'reclassified as mobile hire (own FAQ: soft play equipment hire and event business, travels across Surrey, Sussex and Hampshire).',
  },
  {
    id: 189, city: 'bridlington', slug: 'the-secret-realm-scarborough',
    expect: { name: 'The Secret Realm Scarborough' },
    set: { name: 'Play Planet Scarborough', website: 'https://www.playplanetscarborough.com/' },
    note: 'renamed: The Secret Realm has closed; Play Planet Scarborough now operates at the same address (both websites, 5 Dec 2026).',
  },
  {
    id: 421, city: 'tamworth', slug: 'kids-kingdom-soft-play-namco-funscape',
    expect: { venue_type: 'family-attraction' },
    set: { venue_type: 'indoor' },
    note: "reclassified as indoor soft play (NAMCO's own page: PAC-MAN themed soft play, 90-minute sessions, under-8s).",
  },
]

const pool = await getPool()
const { rows } = await pool.query('SELECT * FROM venues WHERE id = ANY($1)', [FIXES.map((f) => f.id)])
const byId = new Map(rows.map((r) => [r.id, r]))
const todo = FIXES.filter((f) => {
  const r = byId.get(f.id)
  const ok = r && r.is_active && r.slug === f.slug && r.city_slug === f.city &&
    Object.entries(f.expect).every(([k, v]) => r[k] === v) && !r.claimed_by_owner && !r.featured && !r.owner_submitted
  if (!ok) console.log(`  skip #${f.id}: row no longer matches (or is claimed/featured)`)
  return ok
})
for (const f of todo) {
  const r = byId.get(f.id)
  console.log(`${EXECUTE ? 'FIX' : 'would fix'} #${f.id} ${r.name}: ${Object.entries(f.set).map(([k, v]) => `${k} ${JSON.stringify(r[k])} -> ${JSON.stringify(v)}`).join(', ')}`)
}

if (EXECUTE && todo.length) {
  const dir = path.join(ROOT, 'scripts/output/backups')
  fs.mkdirSync(dir, { recursive: true })
  const backup = path.join(dir, `${TAG}-${new Date().toISOString().replace(/[:.]/g, '-')}.json`)
  fs.writeFileSync(backup, JSON.stringify({ rows: todo.map((f) => byId.get(f.id)) }, null, 2))
  console.log(`backup: ${path.relative(ROOT, backup)}`)
  const today = new Date().toISOString().slice(0, 10)
  const client = await pool.connect()
  try {
    await client.query('BEGIN')
    for (const f of todo) {
      const cols = Object.keys(f.set)
      const assigns = cols.map((c, i) => `${c} = $${i + 4}`).join(', ')
      await client.query(
        `UPDATE venues SET ${assigns}, updated_at = NOW(), updated_by = $2,
            enrichment_notes = concat_ws(E'\\n', NULLIF(enrichment_notes, ''), $3::text)
          WHERE id = $1`,
        [f.id, TAG, `${today}: ${f.note}`, ...cols.map((c) => f.set[c])],
      )
    }
    await client.query('COMMIT')
  } catch (e) {
    await client.query('ROLLBACK')
    throw e
  } finally {
    client.release()
  }
}
await pool.end()
console.log(EXECUTE ? 'Done. Now run npm run data:rebuild.' : 'Dry run: nothing written. Re-run with --execute.')
