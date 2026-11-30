// Phase 19-01: fill a missing price_to from the venue's own price note (pricing_hint).
//
// /soft-play-prices shows each centre's lowest ("from") and highest ("up to") published child price.
// These seven rows have a price note copied from the centre's own prices page that names a higher
// child price than price_from, but price_to was never filled, so the page showed the baby price as
// the only figure. Each value below is quoted from the row's own pricing_hint; nothing is new data.
//
// Only rows whose price_to IS NULL and whose note still contains the quoted text are touched.
//
//   node scripts/migrations/phase19-01-price-to-from-notes.mjs             # dry run
//   node scripts/migrations/phase19-01-price-to-from-notes.mjs --execute   # write (prints the undo SQL)
import { getPool, EXECUTE } from './_lib.mjs'

const FIXES = [
  { name: 'Dinotropolis Soft Play', priceTo: 17.0, quote: 'Children 19 months+ £17' },
  { name: 'Brocksbushes Play Barn', priceTo: 8.5, quote: 'Children 1–11 £8.50 peak' },
  { name: 'Play Patch Community Soft Play', priceTo: 3.0, quote: '£3 walk-in' },
  { name: 'Goddenwick Farm Play Barn', priceTo: 7.0, quote: '£7 for ages 3–10' },
  { name: 'Palace Play', priceTo: 9.0, quote: '£9 for children over 0.9m' },
  { name: 'Funplex.', priceTo: 9.95, quote: 'Children £9.95 at peak' },
  { name: 'Kidz Town', priceTo: 9.95, quote: 'play only £9.95' },
]

const pool = await getPool()
const undo = []
let changed = 0
for (const f of FIXES) {
  const { rows } = await pool.query(
    `SELECT id, name, price_from, price_to, pricing_hint FROM venues WHERE is_active AND name = $1 AND price_to IS NULL`,
    [f.name],
  )
  const row = rows.find((r) => (r.pricing_hint ?? '').includes(f.quote))
  if (!row) {
    console.log(`skip  ${f.name}: no active row with price_to NULL and the quoted note`)
    continue
  }
  console.log(`${EXECUTE ? 'set ' : 'would set'} ${row.name} (#${row.id}) price_to = ${f.priceTo}  [note: "${f.quote}"]`)
  undo.push(`UPDATE venues SET price_to = NULL WHERE id = ${row.id};`)
  if (EXECUTE) {
    await pool.query(
      `UPDATE venues SET price_to = $2, updated_at = now(), updated_by = 'phase19-01-price-to-from-notes' WHERE id = $1 AND price_to IS NULL`,
      [row.id, f.priceTo],
    )
    changed++
  }
}
console.log(EXECUTE ? `\n${changed} rows updated. Undo:\n${undo.join('\n')}` : `\nDry run: ${undo.length} rows would change. Re-run with --execute.`)
await pool.end()
