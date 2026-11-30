// Phase 19-02: retire "Admiral Casino: York" (id 234), an adult slot-machine venue
// (admiralslots.co.uk) that was imported as soft play and described as a children's play centre.
// Found when /soft-play/york/with-cafe listed it (30 Nov 2026). Its URL answers 410 via data/gone.json.
//
//   node scripts/migrations/phase19-02-retire-admiral-casino.mjs            # dry run
//   node scripts/migrations/phase19-02-retire-admiral-casino.mjs --execute  # undo: UPDATE venues SET is_active = true WHERE id = 234;
import { getPool, EXECUTE } from './_lib.mjs'

const ID = 234
const NAME = 'Admiral Casino: York'
const pool = await getPool()
const { rows } = await pool.query('SELECT id, name, is_active, claimed_by_owner, plan FROM venues WHERE id = $1', [ID])
const r = rows[0]
if (!r || r.name !== NAME) console.log('skip: row not found or renamed', r)
else if (r.claimed_by_owner || (r.plan && r.plan !== 'free')) console.log('skip: claimed or paying, decide by hand', r)
else if (!r.is_active) console.log('already inactive')
else if (!EXECUTE) console.log(`would retire #${ID} ${NAME}. Re-run with --execute.`)
else {
  await pool.query(`UPDATE venues SET is_active = false, updated_at = now(), updated_by = 'phase19-02-retire-admiral-casino' WHERE id = $1`, [ID])
  console.log(`retired #${ID} ${NAME}. Undo: UPDATE venues SET is_active = true WHERE id = ${ID};`)
}
await pool.end()
