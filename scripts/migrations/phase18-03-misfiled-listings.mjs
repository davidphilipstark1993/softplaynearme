#!/usr/bin/env node
/**
 * phase18-03: the misfiled listings from the Phase 3 report (decided 29 Nov 2026).
 *
 * TYPE: not soft play, so out of the soft play lists. URLs are unchanged and the pages
 *   stay indexable (several get search impressions, e.g. Washington children's centre).
 *   - council children's centres / family hubs and an arcade -> family-attraction
 *   - a council pool and gym -> leisure-centre
 *   - an outdoor park play area -> park-playground (noindex, as all playgrounds are)
 * MERGE: Sure Start Children's Centre (1563) is the same building as Galafield Family
 *   Hub (1589, same address and postcode, which is what it's called now). 1563 is retired
 *   and 301s to 1589.
 * POSTCODE: Richardson's Lowestoft (895) had Hemsby's postcode; Google Places gives
 *   NR32 1TY. The hub (Norwich) is unchanged: it is still the nearest hub.
 * MOVE: The Wonder Wood (864, Watton) is 60 km from the Ipswich hub and 30 km from
 *   Norwich, the hub scripts/lib/derive-city.mjs picks. Moved, old URL 301s.
 *
 * Left alone on purpose: Aspire (Isle of Wight) stays under Portsmouth, its nearest hub;
 * Jump Warehouse Diss stays under Ipswich (the keep rule); Fun 2 Play (Thetford) has no
 * hub within 40 km.
 *
 *   node scripts/migrations/phase18-03-misfiled-listings.mjs            # dry run
 *   node scripts/migrations/phase18-03-misfiled-listings.mjs --execute  # backup, then write
 * Then: npm run data:rebuild.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { getPool, appendRedirects, EXECUTE } from './_lib.mjs'

const TAG = 'phase18-03'
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const TYPES = [
  { id: 1567, slug: 'the-dunes-amusements', type: 'family-attraction' },
  { id: 1589, slug: 'galafield-family-hub', type: 'family-attraction' },
  { id: 1861, slug: 'children-s-centre-washington', type: 'family-attraction' },
  { id: 1711, slug: 'tim-lamb-children-s-centre-newcastle', type: 'family-attraction' },
  { id: 656, slug: 'corfe-mullen-childrens-centre', type: 'family-attraction' },
  { id: 653, slug: 'ferndown-childrens-centre', type: 'family-attraction' },
  { id: 645, slug: 'wareham-childrens-centre', type: 'family-attraction' },
  { id: 292, slug: 'east-end-pool-gym', type: 'leisure-centre' },
  { id: 871, slug: 'childrens-playing-area-longwater-lane-park', type: 'park-playground' },
]
const MERGE = { id: 1563, slug: 'sure-start-children-s-centre', into: 1589 }
const POSTCODE = { id: 895, slug: 'richardsons-family-entertainment-centre-lowestoft', postcode: 'NR32 1TY' }
const MOVE = { id: 864, slug: 'the-wonder-wood', from: 'ipswich', to: 'norwich' }

const pool = await getPool()
const ids = [...TYPES.map((t) => t.id), MERGE.id, MERGE.into, POSTCODE.id, MOVE.id]
const { rows } = await pool.query('SELECT * FROM venues WHERE id = ANY($1)', [ids])
const byId = new Map(rows.map((r) => [r.id, r]))
const ok = (id, slug) => byId.get(id)?.slug === slug && byId.get(id)?.is_active
const note = (s) => `${new Date().toISOString().slice(0, 10)}: ${s}`

const types = TYPES.filter((t) => ok(t.id, t.slug) && byId.get(t.id).venue_type !== t.type)
for (const t of types) console.log(`type  #${t.id} ${byId.get(t.id).name}: ${byId.get(t.id).venue_type} -> ${t.type}`)
const into = byId.get(MERGE.into)
const merge = ok(MERGE.id, MERGE.slug) && into?.is_active ? MERGE : null
if (merge) console.log(`merge #${MERGE.id} -> #${MERGE.into} (301 to /soft-play/${into.city_slug}/${into.slug})`)
const pc = ok(POSTCODE.id, POSTCODE.slug) && byId.get(POSTCODE.id).postcode !== POSTCODE.postcode ? POSTCODE : null
if (pc) console.log(`postcode #${pc.id}: ${byId.get(pc.id).postcode} -> ${pc.postcode}`)
let move = ok(MOVE.id, MOVE.slug) && byId.get(MOVE.id).city_slug === MOVE.from ? MOVE : null
if (move) {
  const clash = await pool.query('SELECT 1 FROM venues WHERE city_slug = $1 AND slug = $2', [MOVE.to, MOVE.slug])
  if (clash.rowCount) { console.log(`skip move: ${MOVE.to}/${MOVE.slug} exists`); move = null }
  else console.log(`move  #${MOVE.id}: /soft-play/${MOVE.from}/${MOVE.slug} -> /soft-play/${MOVE.to}/${MOVE.slug}`)
}

const redirects = []
if (merge) redirects.push({ source: `/soft-play/${byId.get(MERGE.id).city_slug}/${MERGE.slug}`, destination: `/soft-play/${into.city_slug}/${into.slug}`, permanent: true })
if (move) redirects.push({ source: `/soft-play/${MOVE.from}/${MOVE.slug}`, destination: `/soft-play/${MOVE.to}/${MOVE.slug}`, permanent: true })

if (EXECUTE) {
  const dir = path.join(ROOT, 'scripts/output/backups')
  fs.mkdirSync(dir, { recursive: true })
  const backup = path.join(dir, `${TAG}-${new Date().toISOString().replace(/[:.]/g, '-')}.json`)
  fs.writeFileSync(backup, JSON.stringify({ rows }, null, 2))
  console.log(`backup: ${path.relative(ROOT, backup)}`)
  const c = await pool.connect()
  const upd = (id, sets, params, why) =>
    c.query(
      `UPDATE venues SET ${sets}, updated_at = NOW(), updated_by = '${TAG}',
          enrichment_notes = concat_ws(E'\\n', NULLIF(enrichment_notes, ''), $2::text) WHERE id = $1`,
      [id, note(why), ...params],
    )
  try {
    await c.query('BEGIN')
    for (const t of types) await upd(t.id, 'venue_type = $3', [t.type], `venue_type ${byId.get(t.id).venue_type} -> ${t.type} (not a soft play centre).`)
    if (merge) await upd(merge.id, 'is_active = false', [], `retired: same place as #${merge.into} (Galafield Family Hub, same address and postcode).`)
    if (pc) await upd(pc.id, 'postcode = $3', [pc.postcode], `postcode ${byId.get(pc.id).postcode} -> ${pc.postcode} (Google Places; the old one was Hemsby's).`)
    if (move) await upd(move.id, 'city_slug = $3', [move.to], `moved ${move.from} -> ${move.to}: nearest hub (30 km vs 60 km).`)
    await c.query('COMMIT')
  } catch (e) {
    await c.query('ROLLBACK')
    throw e
  } finally {
    c.release()
  }
}
console.log(`redirects ${EXECUTE ? 'added' : 'to add'}: ${appendRedirects(redirects)}`)
await pool.end()
console.log(EXECUTE ? 'Done. Now run npm run data:rebuild.' : 'Dry run: nothing written. Re-run with --execute.')
