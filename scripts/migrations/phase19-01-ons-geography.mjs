#!/usr/bin/env node
/**
 * phase19-01: store each venue's ONS local authority (admin district and, in two-tier
 * areas, county) so county pages can list venues by where they really are.
 *
 * Why not the existing `county` column: it came from mixed sources and is wrong in
 * places (Scunthorpe and Grimsby filed under South Yorkshire, Newark under
 * Lincolnshire). These columns come only from ONS data via postcodes.io:
 *   ons_district  admin_district, e.g. "North Kesteven", "Kingston upon Hull, City of"
 *   ons_county    admin_county (two-tier areas only), e.g. "Lincolnshire"; null for
 *                 unitary and metropolitan districts
 *   ons_postcode  the postcode the lookup used, so a changed postcode is looked up again
 * The existing `county` column is left as it is.
 *
 *   node scripts/migrations/phase19-01-ons-geography.mjs            # dry run: counts only
 *   node scripts/migrations/phase19-01-ons-geography.mjs --execute  # fill new/changed venues
 *   node scripts/migrations/phase19-01-ons-geography.mjs --execute --all   # refresh every venue
 *
 * npm run data:rebuild runs the same fill (scripts/lib/ons-fill.mjs) first, so this is
 * only needed for a full refresh.
 */
import { getPool, EXECUTE } from './_lib.mjs'
import { ensureOnsColumns, fillOns } from '../lib/ons-fill.mjs'

const pool = await getPool()
if (EXECUTE) await ensureOnsColumns(pool)
await fillOns(pool, { all: process.argv.includes('--all'), write: EXECUTE })
await pool.end()
if (!EXECUTE) console.log('Dry run: nothing written. Re-run with --execute.')
