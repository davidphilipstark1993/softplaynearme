/**
 * Fill venues.ons_district / ons_county / ons_postcode from ONS data via postcodes.io.
 * Shared by scripts/migrations/phase19-01-ons-geography.mjs and
 * scripts/rebuild-static-json.mjs (so every rebuild picks up new venues and changed
 * postcodes). lib/onsGeography.ts does the same for one venue at request time.
 *
 * A venue is stale when it has never been looked up or its postcode has changed since
 * (ons_postcode differs). Lookup: the postcode, else the nearest live postcode to the
 * venue's coordinates.
 */
const API = 'https://api.postcodes.io'
export const normPostcode = (p) => (p || '').trim().toUpperCase().replace(/\s+/g, ' ')

export async function ensureOnsColumns(db) {
  await db.query('ALTER TABLE venues ADD COLUMN IF NOT EXISTS ons_district text, ADD COLUMN IF NOT EXISTS ons_county text, ADD COLUMN IF NOT EXISTS ons_postcode text')
}

/** @returns {{ looked: number, resolved: number, updated: number }} */
export async function fillOns(db, { all = false, write = true, log = console.log } = {}) {
  const where = all
    ? 'is_active = true'
    : `is_active = true AND (ons_district IS NULL OR ons_postcode IS DISTINCT FROM upper(regexp_replace(btrim(coalesce(postcode, '')), '\\s+', ' ', 'g')))`
  const { rows } = await db.query(`SELECT id, postcode, lat, lng FROM venues WHERE ${where}`)
  const todo = rows
  const byPostcode = new Map()
  const postcodes = [...new Set(todo.map((r) => normPostcode(r.postcode)).filter(Boolean))]
  for (let i = 0; i < postcodes.length; i += 100) {
    const res = await fetch(`${API}/postcodes`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ postcodes: postcodes.slice(i, i + 100) }),
    }).then((r) => r.json())
    for (const x of res.result ?? []) if (x.result) byPostcode.set(normPostcode(x.query), x.result)
  }
  const found = []
  for (const r of todo) {
    let hit = byPostcode.get(normPostcode(r.postcode))
    if (!hit && r.lat != null && r.lng != null) {
      const res = await fetch(`${API}/postcodes?lon=${r.lng}&lat=${r.lat}&limit=1&radius=500`).then((x) => x.json())
      hit = res.result?.[0]
    }
    if (hit?.admin_district) found.push({ id: r.id, district: hit.admin_district, county: hit.admin_county ?? null, pc: normPostcode(r.postcode) })
  }
  if (write) {
    for (const f of found) {
      await db.query('UPDATE venues SET ons_district = $2, ons_county = $3, ons_postcode = $4 WHERE id = $1', [f.id, f.district, f.county, f.pc])
    }
  }
  log(`ONS geography: ${todo.length} to look up, ${found.length} resolved${write ? ' and saved' : ''}`)
  return { looked: todo.length, resolved: found.length, updated: write ? found.length : 0 }
}
