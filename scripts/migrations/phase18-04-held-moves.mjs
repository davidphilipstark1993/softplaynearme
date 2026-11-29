#!/usr/bin/env node
/**
 * phase18-04: decide the 12 city moves phase13-01 held back (phase13-01-held.json), 29 Nov 2026.
 *
 * Rule: these were deliberate earlier moves, so overturn one only when the venue is in a
 * different county from its hub AND more than 25 km from it. A move costs a redirect and
 * resets the page's ranking, and these have flipped once already.
 *
 * Moved (here, plus 864 The Wonder Wood, Norfolk, 60 km from Ipswich, in phase18-03):
 *   622  Phantom Winger WW   bolton -> blackpool   Lancashire venue, 31.0 km from Bolton (22.3 km from Blackpool)
 * Kept: 333, 423, 1081, 1086, 1116 (already at the nearer hub); 1861 (0.3 km difference);
 *   720 Tiny Tots Town (13.8 km from Swansea); 1703 Captain Sandy's (Retford: Doncaster is
 *   what the postcode-area checker expects; Lincoln is no better a county fit);
 *   1721 East Leake Play Area (22 km, noindex playground); 1731 (mobile hire).
 *
 * Each move: city_slug changes, old URL 301s to the new one, any redirect whose source is
 * the new URL (left from the earlier opposite move) is dropped, chains are flattened.
 *
 *   node scripts/migrations/phase18-04-held-moves.mjs            # dry run
 *   node scripts/migrations/phase18-04-held-moves.mjs --execute  # backup, write
 * Then: npm run data:rebuild.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { getPool, EXECUTE } from './_lib.mjs'

const TAG = 'phase18-04'
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const MOVES = [
  { id: 622, slug: 'phantom-winger-wacky-warehouse', from: 'bolton', to: 'blackpool' },
]
// Wonder Wood was moved in phase18-03; its redirects are tidied here as well.
const TIDY = [...MOVES, { id: 864, slug: 'the-wonder-wood', from: 'ipswich', to: 'norwich' }]

const pool = await getPool()
const { rows } = await pool.query('SELECT * FROM venues WHERE id = ANY($1)', [MOVES.map((m) => m.id)])
const byId = new Map(rows.map((r) => [r.id, r]))
const todo = []
for (const m of MOVES) {
  const v = byId.get(m.id)
  if (!v || v.slug !== m.slug || v.city_slug !== m.from) { console.log(`skip #${m.id}: no longer at ${m.from}/${m.slug}`); continue }
  const clash = await pool.query('SELECT 1 FROM venues WHERE city_slug = $1 AND slug = $2', [m.to, m.slug])
  if (clash.rowCount) { console.log(`skip #${m.id}: ${m.to}/${m.slug} taken`); continue }
  todo.push(m)
  console.log(`move #${m.id} ${v.name}: /soft-play/${m.from}/${m.slug} -> /soft-play/${m.to}/${m.slug}`)
}

if (EXECUTE && todo.length) {
  const dir = path.join(ROOT, 'scripts/output/backups')
  fs.mkdirSync(dir, { recursive: true })
  const backup = path.join(dir, `${TAG}-${new Date().toISOString().replace(/[:.]/g, '-')}.json`)
  fs.writeFileSync(backup, JSON.stringify({ rows: todo.map((m) => byId.get(m.id)) }, null, 2))
  console.log(`backup: ${path.relative(ROOT, backup)}`)
  const c = await pool.connect()
  try {
    await c.query('BEGIN')
    for (const m of todo) {
      await c.query(
        `UPDATE venues SET city_slug = $2, updated_at = NOW(), updated_by = '${TAG}',
            enrichment_notes = concat_ws(E'\\n', NULLIF(enrichment_notes, ''), $3::text) WHERE id = $1`,
        [m.id, m.to, `${new Date().toISOString().slice(0, 10)}: moved ${m.from} -> ${m.to} (held phase13-01 move, decided).`],
      )
    }
    await c.query('COMMIT')
  } catch (e) {
    await c.query('ROLLBACK')
    throw e
  } finally {
    c.release()
  }
}
// A move counts as applied when the DB has the venue at its new hub (so re-runs tidy too).
const { rows: now } = await pool.query('SELECT id, city_slug FROM venues WHERE id = ANY($1)', [TIDY.map((m) => m.id)])
const applied = new Set(now.filter((r) => TIDY.find((m) => m.id === r.id)?.to === r.city_slug).map((r) => r.id))
await pool.end()

// Redirects: add old -> new, drop new -> anything, flatten every chain.
const file = path.join(ROOT, 'data/redirects.json')
let list = JSON.parse(fs.readFileSync(file, 'utf8'))
const moving = TIDY.filter((m) => applied.has(m.id) || (EXECUTE && todo.includes(m)))
const live = new Set(moving.map((m) => `/soft-play/${m.to}/${m.slug}`))
const before = list.length
list = list.filter((e) => !live.has(e.source))
const dropped = before - list.length
for (const m of moving) {
  const source = `/soft-play/${m.from}/${m.slug}`
  if (!list.some((e) => e.source === source)) list.push({ source, destination: `/soft-play/${m.to}/${m.slug}`, permanent: true })
}
const map = new Map(list.map((e) => [e.source, e.destination]))
let flattened = 0
for (const e of list) {
  const seen = new Set([e.source])
  let d = e.destination
  while (map.has(d) && !seen.has(d)) { seen.add(d); d = map.get(d) }
  if (d !== e.destination) { e.destination = d; flattened++ }
}
console.log(`redirects: dropped ${dropped} pointing away from now-live URLs, flattened ${flattened}`)
if (EXECUTE) fs.writeFileSync(file, JSON.stringify(list, null, 2) + '\n')
console.log(EXECUTE ? 'Done. Now run npm run data:rebuild.' : 'Dry run: nothing written. Re-run with --execute.')
