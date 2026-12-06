#!/usr/bin/env node
/**
 * phase21-02: listing fix found while writing the batch 9 town guides (6 Dec 2026).
 * Confirmed by the venue's own website on that date.
 *
 * - #776 The Funky Playbus (Southampton hub): funkyplaybus.co.uk says it is "available to hire for
 *   children's birthday parties, weddings, creche sessions, community events" and "can park up
 *   anywhere with suitable access"; SO50 5AD appears only as the base for its fuel surcharge.
 *   It is a mobile playbus, not a venue you visit. venue_type 'indoor' -> 'mobile-hire'
 *   (noindex, dropped from town lists, URL unchanged), as phase21-01 did for Bears Little Play.
 *
 * Not claimed, featured or owner-submitted (checked 6 Dec 2026). The row is matched by id AND
 * slug AND city_slug AND the old value, so a row that changed since is skipped.
 *
 *   node scripts/migrations/phase21-02-guides-batch9-fixes.mjs            # dry run
 *   node scripts/migrations/phase21-02-guides-batch9-fixes.mjs --execute  # backup, then write
 *
 * Undo: restore venue_type from the backup in scripts/output/backups.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { getPool, EXECUTE } from './_lib.mjs'

const TAG = 'phase21-02'
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')

const FIXES = [
  {
    id: 776, city: 'southampton', slug: 'the-funky-playbus',
    expect: { venue_type: 'indoor' },
    set: { venue_type: 'mobile-hire' },
    note: 'reclassified as mobile hire (own site: playbus available to hire for parties and events, parks up anywhere with suitable access).',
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
