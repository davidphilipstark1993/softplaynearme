#!/usr/bin/env node
/**
 * phase18-02: follow-up to the phase18-01 address fill (approved by David, 28 Nov 2026).
 *
 * RETIRE: Google Places reports these as CLOSED_PERMANENTLY (105 now shows a day
 *   nursery). is_active = false and each URL 301s to its town hub.
 * HIRE: names and Google addresses point to party-hire businesses run from a home
 *   address, not venues you visit. venue_type = 'mobile-hire', which makes the page
 *   noindex and drops it from the town lists and sitemap. The URL is unchanged and
 *   no address is published.
 *
 * None of the 11 is claimed, featured or owner-submitted (checked 28 Nov 2026).
 * Rows are matched by id AND slug AND city_slug, so a changed row is skipped.
 *
 *   node scripts/migrations/phase18-02-closed-and-hire.mjs            # dry run
 *   node scripts/migrations/phase18-02-closed-and-hire.mjs --execute  # backup, then write
 *
 * Afterwards rebuild the static export (npm run data:rebuild).
 * Undo: restore is_active / venue_type from the backup and remove the 4 redirects.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { getPool, appendRedirects, EXECUTE } from './_lib.mjs'

const TAG = 'phase18-02'
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')

const RETIRE = [
  { id: 105, city: 'leeds', slug: 'junglecatz-soft-play-leeds' },
  { id: 265, city: 'sunderland', slug: 'the-playgroup-patch-sunderland' },
  { id: 276, city: 'sunderland', slug: 'mister-twister-s-jump-centre-sunderland' },
  { id: 1143, city: 'wolverhampton', slug: 'luxe-soft-play-hire-wolverhampton-birmingham' },
]
const HIRE = [
  { id: 267, city: 'bolton', slug: 'little-stars-soft-play-limited' },
  { id: 428, city: 'birmingham', slug: 'little-play-barn' },
  { id: 507, city: 'bradford', slug: 'softplay-toys4kids-ltd-bradford' },
  { id: 569, city: 'derby', slug: 'awesome-softplays' },
  { id: 574, city: 'nottingham', slug: 'pop-and-play-by-holly-nottingham' },
  { id: 590, city: 'leicester', slug: 'soft-play-parties-leicester' },
  { id: 939, city: 'bournemouth', slug: 'soft-play-party-hire' },
]

const pool = await getPool()
const all = [...RETIRE, ...HIRE]
const { rows } = await pool.query('SELECT * FROM venues WHERE id = ANY($1)', [all.map((t) => t.id)])
const byId = new Map(rows.map((r) => [r.id, r]))
const matches = (t) => { const r = byId.get(t.id); return r && r.slug === t.slug && r.city_slug === t.city ? r : null }

const retire = RETIRE.filter((t) => matches(t)?.is_active)
const hire = HIRE.filter((t) => { const r = matches(t); return r?.is_active && r.venue_type !== 'mobile-hire' })
for (const t of all) if (!matches(t)) console.log(`  skip #${t.id}: id/slug/city no longer match`)

const redirects = retire.map((t) => ({ source: `/soft-play/${t.city}/${t.slug}`, destination: `/soft-play/${t.city}`, permanent: true }))
for (const t of retire) console.log(`${EXECUTE ? 'RETIRE' : 'would retire'} #${t.id} ${byId.get(t.id).name} (301 -> /soft-play/${t.city})`)
for (const t of hire) console.log(`${EXECUTE ? 'HIRE' : 'would reclassify'} #${t.id} ${byId.get(t.id).name}: ${byId.get(t.id).venue_type} -> mobile-hire`)

if (EXECUTE && (retire.length || hire.length)) {
  const dir = path.join(ROOT, 'scripts/output/backups')
  fs.mkdirSync(dir, { recursive: true })
  const backup = path.join(dir, `${TAG}-${new Date().toISOString().replace(/[:.]/g, '-')}.json`)
  fs.writeFileSync(backup, JSON.stringify({ rows: [...retire, ...hire].map((t) => byId.get(t.id)) }, null, 2))
  console.log(`backup: ${path.relative(ROOT, backup)}`)
  const today = new Date().toISOString().slice(0, 10)
  const client = await pool.connect()
  try {
    await client.query('BEGIN')
    for (const t of retire) {
      await client.query(
        `UPDATE venues SET is_active = false, updated_at = NOW(), updated_by = $2,
            enrichment_notes = concat_ws(E'\\n', NULLIF(enrichment_notes, ''), $3::text)
          WHERE id = $1`,
        [t.id, TAG, `${today}: retired, Google Places reports permanently closed.`],
      )
    }
    for (const t of hire) {
      await client.query(
        `UPDATE venues SET venue_type = 'mobile-hire', updated_at = NOW(), updated_by = $2,
            enrichment_notes = concat_ws(E'\\n', NULLIF(enrichment_notes, ''), $3::text)
          WHERE id = $1`,
        [t.id, TAG, `${today}: reclassified as mobile hire (party-hire business at a home address; address not published).`],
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
const added = appendRedirects(redirects)
console.log(`redirects ${EXECUTE ? 'added' : 'to add'}: ${added}`)
await pool.end()
console.log(EXECUTE ? 'Done. Now run npm run data:rebuild.' : 'Dry run: nothing written. Re-run with --execute.')
