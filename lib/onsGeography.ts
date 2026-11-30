/**
 * Look up one venue's ONS local authority from its postcode (postcodes.io) and store it,
 * so a new venue or a changed postcode shows on the right county page straight away.
 * The same fill runs in bulk on every static rebuild (scripts/lib/ons-fill.mjs), which
 * catches anything this misses. Never throws: a lookup failure must not break a save.
 */
import type { PoolClient } from 'pg'

const norm = (p: string | null | undefined) => (p || '').trim().toUpperCase().replace(/\s+/g, ' ')

export async function refreshOnsGeography(client: PoolClient, venueId: number): Promise<void> {
  try {
    const { rows } = await client.query('SELECT postcode FROM venues WHERE id = $1', [venueId])
    const pc = norm(rows[0]?.postcode)
    if (!pc) return
    const res = await fetch(`https://api.postcodes.io/postcodes/${encodeURIComponent(pc)}`, { signal: AbortSignal.timeout(4000) })
    if (!res.ok) return
    const r = (await res.json())?.result
    if (!r?.admin_district) return
    await client.query('UPDATE venues SET ons_district = $2, ons_county = $3, ons_postcode = $4 WHERE id = $1', [
      venueId, r.admin_district, r.admin_county ?? null, pc,
    ])
  } catch (e) {
    console.warn('[onsGeography] lookup skipped:', (e as Error).message)
  }
}
